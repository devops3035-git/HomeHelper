from fastapi import APIRouter


from app.core.config import settings


router = APIRouter(tags=["Health"])




@router.get("/health", summary="Liveness check")
def health() -> dict:
    return {"status": "ok", "app": settings.APP_NAME, "version": "1.0.0"}
