from pydantic import BaseModel, Field


from app.schemas.user import User




class SessionRequest(BaseModel):
    """The Firebase ID token the app got back from Firebase Auth."""
    id_token: str = Field(..., min_length=10)




class RefreshRequest(BaseModel):
    refresh_token: str = Field(..., min_length=10)




class TokenPair(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int




class SessionResponse(TokenPair):
    user: User




class DeviceTokenRequest(BaseModel):
    fcm_token: str = Field(..., min_length=10)
    platform: str = Field("android", pattern="^(android|ios)$")
