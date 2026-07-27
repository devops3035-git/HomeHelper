"""Application configuration, loaded once from the environment."""
from functools import lru_cache
from typing import List


from pydantic_settings import BaseSettings, SettingsConfigDict




class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


    APP_NAME: str = "Home Helper API"
    API_V1_PREFIX: str = "/api/v1"
    DEBUG: bool = True
    HOST: str = "0.0.0.0"
    PORT: int = 8000


    JWT_SECRET_KEY: str = "change-me"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_DAYS: int = 30


    FIREBASE_CREDENTIALS_PATH: str = "./serviceAccountKey.json"
    FIREBASE_PROJECT_ID: str = ""


    ENABLE_REMINDER_SCHEDULER: bool = True
    REMINDER_SCAN_INTERVAL_MINUTES: int = 15


    CORS_ORIGINS: str = "http://localhost:8081"


    @property
    def cors_origins_list(self) -> List[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]




@lru_cache
def get_settings() -> Settings:
    return Settings()




settings = get_settings()
