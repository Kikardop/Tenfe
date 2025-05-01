from typing import List
from fastapi import FastAPI, HTTPException, Depends
from passlib.context import CryptContext
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.main import app
from fastapiFolder.database import get_db
from tenfe.src.app.administrador.models import Administrador
from tenfe.src.app.administrador.schemas import AdministradorCreate, AdministradorResponse, AdministradorLoginRequest, AdministradorLoginResponse, AdministradorBase
import re
from datetime import date

#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 
# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
#CRUD ADMINISTRADORES -------------------------------------------------------------------------------------------------------------------------------


#Comprueba que los datos básicos son correctos
@app.post("/administradores/validar")
async def validar_datos_admin(datos: AdministradorBase, db: Session = Depends(get_db)):
    if db.query(Administrador).filter(Administrador.EMAIL == datos.EMAIL).first():
        raise HTTPException(status_code=400, detail="El email ya está registrado.")
    
    if db.query(Administrador).filter(Administrador.DNI == datos.DNI).first():
        raise HTTPException(status_code=400, detail="El DNI ya está registrado.")
    
    hoy = date.today()
    edad_minima = hoy.replace(year=hoy.year - 18)
    if datos.FECHA_NACIMIENTO > edad_minima:
        raise HTTPException(status_code=400, detail="Debes ser mayor de edad para registrarte.")
    
    return {"message": "Datos válidos"}


#Añade los datos comprobados y la contraseña
@app.post("/administradores", response_model=AdministradorResponse)
async def create_administrador(admin: AdministradorCreate, db: Session = Depends(get_db)):
    db_admin_email = db.query(Administrador).filter(Administrador.EMAIL == admin.EMAIL).first()
    if db_admin_email:
        raise HTTPException(status_code=400, detail="El email ya está registrado.")

    db_admin_dni = db.query(Administrador).filter(Administrador.DNI == admin.DNI).first()
    if db_admin_dni:
        raise HTTPException(status_code=400, detail="El DNI ya está registrado.")
    
    hashed_password = pwd_context.hash(admin.CONTRASEÑA)
    db_admin = Administrador(
        DNI=admin.DNI,
        EMAIL=admin.EMAIL,
        CONTRASEÑA=hashed_password,
        TELEFONO=admin.TELEFONO,
        NOMBRE=admin.NOMBRE,
        APELLIDOS=admin.APELLIDOS,
        FECHA_NACIMIENTO=admin.FECHA_NACIMIENTO,
        PAIS=admin.PAIS,
        CODIGO_POSTAL=admin.CODIGO_POSTAL
    )
    try:        
        db.add(db_admin)
        db.commit()
        db.refresh(db_admin)
        return db_admin
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "Error al registrar administrador:": 400}


#Inicio sesion (Admin)
@app.get("/administradores/{admin_id}", response_model=List[AdministradorResponse])
async def get_administrador(admin_id: int, db: Session = Depends(get_db)):
    db_admin = db.query(Administrador).filter(Administrador.ID_ADMIN == admin_id).first()
    if not db_admin:
        raise HTTPException(status_code=404, detail="Administrador no encontrado")    
    return db_admin

#Inicio de sesión - Comprueba usuario y contraseña
@app.post("/administradores/login", response_model=AdministradorLoginResponse)
async def get_login(data: AdministradorLoginRequest, db: Session = Depends(get_db)):
    admin = db.query(Administrador).filter(Administrador.DNI == data.DNI).first()
    if not admin or not pwd_context.verify(data.CONTRASEÑA, admin.CONTRASEÑA):
        raise HTTPException(401, "DNI o contraseña incorrectos")

    return AdministradorLoginResponse(
        tipo="administrador",
        ID_ADMIN=admin.ID_ADMIN,
        EMAIL=admin.EMAIL,
        NOMBRE=admin.NOMBRE,
        APELLIDOS=admin.APELLIDOS,
        DNI=admin.DNI,
        TELEFONO=admin.TELEFONO,
        FECHA_NACIMIENTO=admin.FECHA_NACIMIENTO,
        PAIS=admin.PAIS,
        CODIGO_POSTAL=admin.CODIGO_POSTAL
    )