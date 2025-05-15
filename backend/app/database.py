from sqlalchemy import create_engine, Enum as SQLEnum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
# Database configuration
#SQLALCHEMY_DATABASE_URL = "mysql+pymysql://webapp:admin@localhost/webapp"
SQLALCHEMY_DATABASE_URL = os.getenv(
    "DB_URL",
    "mysql+pymysql://usuario:contrasena123@mysql-db:3306/webapp"  # fallback
)
engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Database Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

