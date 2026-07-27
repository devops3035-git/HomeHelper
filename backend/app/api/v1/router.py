from fastapi import APIRouter


from app.api.v1.endpoints import auth, budgets, expenses, health, reminders, reports


api_router = APIRouter()
api_router.include_router(health.router)
api_router.include_router(auth.router)
api_router.include_router(expenses.router)
api_router.include_router(budgets.router)
api_router.include_router(reminders.router)
api_router.include_router(reports.router)
