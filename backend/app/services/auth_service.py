from typing import Any, Dict


from app.core.exceptions import AuthError, NotFoundError
from app.core.firebase import get_auth
from app.core.security import (
    ACCESS,
    REFRESH,
    access_token_expires_in,
    create_access_token,
    create_refresh_token,
    decode_token,
)
from app.repositories.device import device_repository
from app.repositories.user import user_repository
from app.schemas.auth import DeviceTokenRequest, SessionResponse, TokenPair
from app.schemas.user import User, UserUpdate
from app.utils.dates import utc_now


DEFAULTS = {
    "currency": "INR",
    "language": "en",
    "theme": "system",
    "notifications_enabled": True,
}




class AuthService:
    def exchange_firebase_token(self, id_token: str) -> SessionResponse:
        try:
            claims = get_auth().verify_id_token(id_token)
        except Exception as exc:  # noqa: BLE001 - firebase raises many types
            raise AuthError("That sign-in token isn't valid. Try signing in again.") from exc


        uid = claims["uid"]
        profile = user_repository.get(uid)
        now = utc_now()


        if profile is None:
            payload = {
                "name": claims.get("name") or (claims.get("email") or "there").split("@")[0],
                "email": claims.get("email", ""),
                "photo_url": claims.get("picture"),
                "created_at": now,
                "updated_at": now,
                **DEFAULTS,
            }
            profile = user_repository.upsert(uid, payload)
        else:
            profile = user_repository.upsert(uid, {"updated_at": now})


        return SessionResponse(
            access_token=create_access_token(uid),
            refresh_token=create_refresh_token(uid),
            expires_in=access_token_expires_in(),
            user=User(**self._clean(profile)),
        )


    def refresh(self, refresh_token: str) -> TokenPair:
        payload = decode_token(refresh_token, REFRESH)
        uid = payload["sub"]
        if user_repository.get(uid) is None:
            raise AuthError("This account no longer exists.")
        return TokenPair(
            access_token=create_access_token(uid),
            refresh_token=create_refresh_token(uid),
            expires_in=access_token_expires_in(),
        )


    def current_user_id(self, access_token: str) -> str:
        return decode_token(access_token, ACCESS)["sub"]


    def get_profile(self, user_id: str) -> User:
        profile = user_repository.get(user_id)
        if profile is None:
            raise NotFoundError("We couldn't find that profile.")
        return User(**self._clean(profile))


    def update_profile(self, user_id: str, payload: UserUpdate) -> User:
        changes = payload.model_dump(exclude_unset=True, exclude_none=True)
        if not changes:
            return self.get_profile(user_id)
        changes["updated_at"] = utc_now()
        updated = user_repository.upsert(user_id, changes)


        if "name" in changes:
            get_auth().update_user(user_id, display_name=changes["name"])
        return User(**self._clean(updated))


    def register_device(self, user_id: str, payload: DeviceTokenRequest) -> None:
        device_repository.register(
            user_id,
            payload.fcm_token,
            {"platform": payload.platform, "updated_at": utc_now()},
        )


    def unregister_device(self, user_id: str, token: str) -> None:
        device_repository.delete(user_id, token)


    @staticmethod
    def _clean(profile: Dict[str, Any]) -> Dict[str, Any]:
        merged = {**DEFAULTS, **profile}
        merged.setdefault("name", "there")
        merged.setdefault("email", "")
        return merged




auth_service = AuthService()
