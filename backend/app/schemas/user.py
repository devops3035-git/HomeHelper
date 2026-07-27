from datetime import datetime
from typing import Optional


from pydantic import BaseModel, EmailStr, Field




class UserBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=60)
    email: EmailStr
    photo_url: Optional[str] = None




class UserCreate(UserBase):
    id: str




class UserUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=60)
    photo_url: Optional[str] = None
    currency: Optional[str] = Field(None, min_length=1, max_length=5)
    language: Optional[str] = Field(None, pattern="^(en|ta)$")
    theme: Optional[str] = Field(None, pattern="^(light|dark|system)$")
    notifications_enabled: Optional[bool] = None




class User(UserBase):
    id: str
    currency: str = "INR"
    language: str = "en"
    theme: str = "system"
    notifications_enabled: bool = True
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
