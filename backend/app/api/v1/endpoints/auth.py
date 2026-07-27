from fastapi import APIRouter, Depends, status


from app.api.deps import get_current_user_id
from app.schemas.auth import (
    DeviceTokenRequest,
    RefreshRequest,
    SessionRequest,
    SessionResponse,
    TokenPair,
)
from app.schemas.common import Message
from app.schemas.user import User, UserUpdate
from app.services.auth_service import auth_service


router = APIRouter(prefix="/auth", tags=["Authentication"])




@router.post("/session", response_model=SessionResponse, summary="Exchange a Firebase ID token for API tokens")
def create_session(payload: SessionRequest) -> SessionResponse:
    return auth_service.exchange_firebase_token(payload.id_token)




@router.post("/refresh", response_model=TokenPair, summary="Get a fresh access token")
def refresh(payload: RefreshRequest) -> TokenPair:
    return auth_service.refresh(payload.refresh_token)




@router.get("/me", response_model=User, summary="Current user profile")
def me(user_id: str = Depends(get_current_user_id)) -> User:
    return auth_service.get_profile(user_id)




@router.patch("/me", response_model=User, summary="Update profile and preferences")
def update_me(payload: UserUpdate, user_id: str = Depends(get_current_user_id)) -> User:
    return auth_service.update_profile(user_id, payload)




@router.post("/devices", response_model=Message, status_code=status.HTTP_201_CREATED, summary="Register an FCM token")
def register_device(
    payload: DeviceTokenRequest, user_id: str = Depends(get_current_user_id)
) -> Message:
    auth_service.register_device(user_id, payload)
    return Message(message="Device registered for notifications.")




@router.delete("/devices/{fcm_token}", response_model=Message, summary="Remove an FCM token on logout")
def unregister_device(fcm_token: str, user_id: str = Depends(get_current_user_id)) -> Message:
    auth_service.unregister_device(user_id, fcm_token)
    return Message(message="Device removed.")
