"""Backend-issued JWT session tokens.


Flow:
  1. The app signs in with Firebase Auth and receives a Firebase ID token.
  2. It posts that ID token to /auth/session.
  3. We verify it with the Admin SDK and mint our own short-lived access token
     plus a long-lived refresh token. Every other endpoint trusts only our JWT.
"""
from datetime import datetime, timedelta, timezone
from typing import Any, Dict


from jose import JWTError, jwt


from app.core.config import settings
from app.core.exceptions import AuthError


ACCESS = "access"
REFRESH = "refresh"




def _create_token(subject: str, token_type: str, expires_delta: timedelta) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": subject,
        "type": token_type,
        "iat": int(now.timestamp()),
        "exp": int((now + expires_delta).timestamp()),
    }
    return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)




def create_access_token(user_id: str) -> str:
    return _create_token(
        user_id, ACCESS, timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )




def create_refresh_token(user_id: str) -> str:
    return _create_token(
        user_id, REFRESH, timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    )




def decode_token(token: str, expected_type: str) -> Dict[str, Any]:
    try:
        payload = jwt.decode(
            token, settings.JWT_SECRET_KEY, algorithms=[settings.JWT_ALGORITHM]
        )
    except JWTError as exc:
        raise AuthError("Your session has expired. Sign in again.") from exc


    if payload.get("type") != expected_type:
        raise AuthError("Wrong token type for this request.")
    if not payload.get("sub"):
        raise AuthError("Token is missing a subject.")
    return payload




def access_token_expires_in() -> int:
    return settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60
