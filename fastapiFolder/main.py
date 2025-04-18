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

app = FastAPI(docs_url="/doc")

# Habilitar CORS
origins = ["http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(usuario_router, prefix="/usuarios", tags=["usuarios"])


@app.get("/")
def read_root():
    return {"message": "¡Hola, Mundo!"}

# Incluir las rutas del CRUD
app.include_router(usuario_router)
