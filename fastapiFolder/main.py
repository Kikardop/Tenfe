from typing import List
from datetime import date
from fastapi import FastAPI, HTTPException, Depends
from passlib.context import CryptContext
from typing import Optional
from pydantic import BaseModel, EmailStr
from datetime import date
from sqlalchemy.orm import Session
from fastapiFolder.database import *

#Para probar poner: uvicorn fastapiFolder.main:app --reload
#fastapiFolder.main es la ruta en el proyecto de este archivo main.py y app es el inicializador de fastapi que está mas abajo


from fastapi.middleware.cors import CORSMiddleware
from tenfe.src.app.usuario.crud import router as usuario_router
from tenfe.src.app.viaje.crud import router as viajes_router
from tenfe.src.app.historial.crud import router as historiales_router
from tenfe.src.app.billete.crud import router as billete_router

app = FastAPI(docs_url="/docs", redoc_url="/redoc")


# Habilitar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.get("/")
def read_root():
    return {"message": "¡Hola, Mundo!"}

# Incluir las rutas del CRUD
app.include_router(usuario_router, prefix="/usuarios", tags=["usuarios"])
app.include_router(viajes_router, prefix="/viajes", tags=["viajes"])
app.include_router(historiales_router, prefix="/historiales", tags=["historiales"])
app.include_router(billete_router, prefix="/billetes", tags=["billetes"])
