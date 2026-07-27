from pydantic import BaseModel, Field


from app.utils.constants import ExpenseCategory




class CategoryItemCreate(BaseModel):
    category: ExpenseCategory
    name: str = Field(..., min_length=1, max_length=40)




class CategoryItem(CategoryItemCreate):
    id: str
