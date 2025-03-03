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



# Pydantic Models

class UsuarioBase(BaseModel): #Esto es lo que se espera por defecto(EmailStr comprueba que el email tiene formato de email)
    EMAIL: EmailStr
    NOMBRE: str
    APELLIDOS: str

class UsuarioCreate(UsuarioBase): #Esto es para contraseñas
    CONTRASEÑA: str 

class UsuarioResponse(UsuarioBase): #Esto es lo que se devuelve
    ID_USUARIO: int
    
class AdministradorBase(BaseModel):
    EMAIL: EmailStr
    NOMBRE: str
    APELLIDOS: str
    class Config:
        from_attributes = True

class AdministradorCreate(AdministradorBase):
    CONTRASEÑA: str

class AdministradorResponse(AdministradorBase):
    ID_ADMIN: int
    
class EstacionBase(BaseModel):
    NOMBRE: str
    CIUDAD: str
    CODIGO_POSTAL: str
    class Config:
        from_attributes = True

class EstacionCreate(EstacionBase):
    pass

class EstacionResponse(EstacionBase):
    ID_ESTACION: int
    
class ViajeBase(BaseModel):
    ORIGEN: int
    DESTINO: int
    HORA: str
    FECHA: date
    PRECIO: float
    MATRICULA_TREN: str
    RETRASO: int
    class Config:
        from_attributes = True

class ViajeCreate(ViajeBase):
    pass

class ViajeResponse(ViajeBase):
    ID_VIAJE: int

class Config:
    from_attributes = True


# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

app = FastAPI(docs_url="/doc")


@app.get("/")
def read_root():
    return {"message": "¡Hola, Mundo!"} #Primera seccion que sale en fastapi para probar simplemente

#CRUD para Usuarios
@app.post("/usuarios/", response_model=UsuarioResponse)
async def create_usuario(user: UsuarioCreate, db: Session = Depends(get_db)):
    hashed_password = pwd_context.hash(user.CONTRASEÑA)
    db_user = Usuario(
        EMAIL=user.EMAIL,
        CONTRASEÑA=hashed_password,
        NOMBRE=user.NOMBRE,
        APELLIDOS=user.APELLIDOS
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/usuarios/", response_model=List[UsuarioResponse])
async def get_usuarios(db: Session = Depends(get_db)):
    return db.query(Usuario).all()


#CRUD para Administradores
@app.post("/administradores/", response_model=AdministradorResponse)
async def create_administrador(admin: AdministradorCreate, db: Session = Depends(get_db)):
    hashed_password = pwd_context.hash(admin.CONTRASEÑA)
    db_admin = Administrador(
        EMAIL=admin.EMAIL,
        CONTRASEÑA=hashed_password,
        NOMBRE=admin.NOMBRE,
        APELLIDOS=admin.APELLIDOS
    )
    db.add(db_admin)
    db.commit()
    db.refresh(db_admin)
    return db_admin

@app.get("/administradores/", response_model=List[AdministradorResponse])
async def get_administradores(db: Session = Depends(get_db)):
    return db.query(Administrador).all()

#CRUD para Estaciones
@app.post("/estaciones/", response_model=EstacionResponse)
async def create_estacion(estacion: EstacionCreate, db: Session = Depends(get_db)):
    db_estacion = Estaciones(**estacion.dict())
    db.add(db_estacion)
    db.commit()
    db.refresh(db_estacion)
    return db_estacion

@app.get("/estaciones/", response_model=List[EstacionResponse])
async def get_estaciones(db: Session = Depends(get_db)):
    return db.query(Estaciones).all()

#CRUD para Viajes
@app.post("/viajes/", response_model=ViajeResponse)
async def create_viaje(viaje: ViajeCreate, db: Session = Depends(get_db)):
    db_viaje = Viaje(**viaje.dict())
    db.add(db_viaje)
    db.commit()
    db.refresh(db_viaje)
    return db_viaje

@app.get("/viajes/", response_model=List[ViajeResponse])
async def get_viajes(db: Session = Depends(get_db)):
    return db.query(Viaje).all()




