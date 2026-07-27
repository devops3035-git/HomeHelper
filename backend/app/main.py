from contextlib import asynccontextmanager


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from app.api.v1.router import api_router
from app.core.config import settings
from app.core.exceptions import register_exception_handlers
from app.core.firebase import init_firebase
from app.core.logging import configure_logging, get_logger
from app.jobs.reminder_scheduler import start_scheduler, stop_scheduler


configure_logging(settings.DEBUG)
logger = get_logger(__name__)




@asynccontextmanager
async def lifespan(_: FastAPI):
    init_firebase()
    start_scheduler()
    logger.info("%s is up on http://%s:%s", settings.APP_NAME, settings.HOST, settings.PORT)
    yield
    stop_scheduler()




app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    description=(
        "Household expenses and reminders for normal families.\n\n"
        "**Auth:** sign in with Firebase in the app, POST the Firebase ID token to "
        "`/auth/session`, then send `Authorization: Bearer <access_token>` on every "
        "other call."
    ),
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
    lifespan=lifespan,
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


register_exception_handlers(app)
app.include_router(api_router, prefix=settings.API_V1_PREFIX)




@app.get("/", include_in_schema=False)
def root() -> dict:
    return {"app": settings.APP_NAME, "docs": "/docs"}
