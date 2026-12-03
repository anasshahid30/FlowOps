import os
from typing import List
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "FlowOps API"
    VERSION: str = "1.0.0"
    API_V1_PREFIX: str = "/api/v1"

    # MySQL connection string (PyMySQL driver)
    # Example: mysql+pymysql://USER:PASSWORD@localhost:3306/flowops_db
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL",
        "mysql+pymysql://root:@127.0.0.1:3306/flowops_db?charset=utf8mb4"
    )

    # Allowed CORS Origins for Next.js frontend
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        case_sensitive = True


settings = Settings()
