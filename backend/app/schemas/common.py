from typing import Generic, List, Optional, TypeVar


from pydantic import BaseModel, Field


T = TypeVar("T")




class Message(BaseModel):
    message: str




class Page(BaseModel, Generic[T]):
    items: List[T]
    total: int
    limit: int = Field(50, ge=1, le=200)
    offset: int = Field(0, ge=0)




class ErrorDetail(BaseModel):
    field: Optional[str] = None
    message: str




class ErrorBody(BaseModel):
    code: str
    message: str
    details: Optional[List[ErrorDetail]] = None




class ErrorResponse(BaseModel):
    success: bool = False
    error: ErrorBody
