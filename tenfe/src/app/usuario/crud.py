from fastapi import FastAPI, HTTPException, Depends, APIRouter
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.auth import is_admin_user, is_valid_user
from fastapiFolder.main import app
from fastapiFolder.database import get_db
from tenfe.src.app.usuario.models import Usuario
from tenfe.src.app.usuario.schemas import UsuarioCreate, UsuarioResponse, UsuarioBase, UsuarioLoginRequest
from passlib.context import CryptContext
from typing import List
from datetime import date
import re


#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
#CRUD USUARIOS -------------------------------------------------------------------------------------------------------------------------------


#Registro de usuarios

#Comprueba que los datos básicos son correctos

NAME_REGEX = re.compile(r'^[A-Za-zÁÉÍÓÚÑáéíóúñ\s]+$')
DNI_REGEX  = re.compile(r'^\d{8}[A-Za-z]$')
CP_REGEX   = re.compile(r'^\d{5}$')

@app.post("/usuarios/validar")
async def validar_datos_usuario(datos: UsuarioBase, db: Session = Depends(get_db)):
    if db.query(Usuario).filter(Usuario.EMAIL == datos.EMAIL).first():
        raise HTTPException(status_code=400, detail="El email ya está registrado.")
    
    if db.query(Usuario).filter(Usuario.DNI == datos.DNI).first():
        raise HTTPException(status_code=400, detail="El DNI ya está registrado.")

    if not NAME_REGEX.match(datos.NOMBRE):
        raise HTTPException(
            status_code=422,
            detail="El nombre solo puede contener letras y espacios."
        )

    if not NAME_REGEX.match(datos.APELLIDOS):
        raise HTTPException(
            status_code=422,
            detail="Los apellidos solo pueden contener letras y espacios."
        )

    if datos.PAIS and not NAME_REGEX.match(datos.PAIS):
        raise HTTPException(
            status_code=422,
            detail="El país solo puede contener letras y espacios."
        )

    if not DNI_REGEX.match(datos.DNI):
        raise HTTPException(
            status_code=422,
            detail="El DNI debe tener 8 dígitos seguidos de una letra."
        )

    if not CP_REGEX.match(datos.CODIGO_POSTAL):
        raise HTTPException(
            status_code=422,
            detail="El código postal debe constar de 5 dígitos."
        )

    hoy = date.today()
    edad_minima = hoy.replace(year=hoy.year - 18)
    if datos.FECHA_NACIMIENTO > edad_minima:
        raise HTTPException(status_code=400, detail="Debes ser mayor de edad para registrarte.")
    
    return {"message": "Datos válidos"}


#Añade los datos comprobados y la contraseña
@app.post("/usuarios", response_model=UsuarioResponse)
async def create_usuario(user: UsuarioCreate, db: Session = Depends(get_db)):
    
    hashed_password = pwd_context.hash(user.CONTRASEÑA)
    db_user = Usuario(
        DNI=user.DNI,
        EMAIL=user.EMAIL,
        CONTRASEÑA=hashed_password,
        TELEFONO=user.TELEFONO,
        NOMBRE=user.NOMBRE,
        APELLIDOS=user.APELLIDOS,
        FECHA_NACIMIENTO=user.FECHA_NACIMIENTO,
        PAIS=user.PAIS,
        CODIGO_POSTAL=user.CODIGO_POSTAL,
        ROL=0
    )
    try:        
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "Error al registrar usuario:": 400}
    

@app.post("/usuarios/admin", response_model=UsuarioResponse)
async def create_usuario_admin(user: UsuarioCreate, db: Session = Depends(get_db),current_user: UsuarioBase = Depends(is_admin_user)):
    
    hashed_password = pwd_context.hash(user.CONTRASEÑA)
    db_user = Usuario(
        DNI=user.DNI,
        EMAIL=user.EMAIL,
        CONTRASEÑA=hashed_password,
        TELEFONO=user.TELEFONO,
        NOMBRE=user.NOMBRE,
        APELLIDOS=user.APELLIDOS,
        FECHA_NACIMIENTO=user.FECHA_NACIMIENTO,
        PAIS=user.PAIS,
        CODIGO_POSTAL=user.CODIGO_POSTAL,
        ROL=1
    )
    try:        
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "Error al registrar usuario:": 400}

#Obtener id usuario - Comrpueba usuario
@app.get("/usuarios/{user_id}", response_model=UsuarioResponse)
async def get_usuario(user_id: int, db: Session = Depends(get_db),current_user: UsuarioBase = Depends(is_valid_user)):
    if current_user.role != 1 and current_user.ID_USUARIO != user_id:
        raise HTTPException(status_code=403, detail="No autorizado")
    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == user_id).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Usuario no encontrado")    
    return db_user


#Obtener usuario por DNI - Comprueba usuario
def get_usuario_dni(db: Session, dni: str):
    db_user = db.query(Usuario).filter(Usuario.DNI == dni).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Usuario no encontrado")
    return db_user




#Inicio de sesión - Comprueba usuario y contraseña
#@app.post("/usuarios/login", response_model=UsuarioResponse)
#async def get_login(data: UsuarioLoginRequest, db: Session = Depends(get_db)):
#    user = db.query(Usuario).filter(Usuario.DNI == data.DNI).first()
#    if not user or not pwd_context.verify(data.CONTRASEÑA, user.CONTRASEÑA):
#        raise HTTPException(401, "DNI o contraseña incorrectos")
#
#    return UsuarioResponse(
#        tipo="usuario",
#        ID_USUARIO=user.ID_USUARIO,
#        EMAIL=user.EMAIL,
#        NOMBRE=user.NOMBRE,
#        APELLIDOS=user.APELLIDOS,
#        DNI=user.DNI,
#        TELEFONO=user.TELEFONO,
#        FECHA_NACIMIENTO=user.FECHA_NACIMIENTO,
#        PAIS=user.PAIS,
#        CODIGO_POSTAL=user.CODIGO_POSTAL,
#        ROL=user.ROL
#    )
    
#Editar perfil de usuario
@app.put("/usuarios/{user_id}", response_model=UsuarioResponse)
async def update_usuario(user_id: int, user: UsuarioCreate, db: Session = Depends(get_db),current_user: UsuarioBase = Depends(is_valid_user)):
    if current_user.role != 1 and current_user.ID_USUARIO != user_id:
        raise HTTPException(status_code=403, detail="No autorizado")
    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    db_user.DNI = user.DNI
    db_user.EMAIL = user.EMAIL
    db_user.CONTRASEÑA = pwd_context.hash(user.CONTRASEÑA)
    db_user.TELEFONO = user.TELEFONO
    db_user.NOMBRE = user.NOMBRE
    db_user.APELLIDOS = user.APELLIDOS
    db_user.FECHA_NACIMIENTO = user.FECHA_NACIMIENTO
    db_user.PAIS = user.PAIS
    db_user.CODIGO_POSTAL = user.CODIGO_POSTAL

    try:
        db.commit()
        db.refresh(db_user)
        return db_user
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
        
#Eliminar perfil de usuario
@app.delete("/usuarios/{user_id}")
async def delete_usuario(user_id: int, db: Session = Depends(get_db),current_user: UsuarioBase = Depends(is_valid_user)):
    if current_user.role != 1 and current_user.ID_USUARIO != user_id:
        raise HTTPException(status_code=403, detail="No autorizado")
    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    try:

        db.delete(db_user)
        db.commit()
        return {"message": f"Usuario con ID {user_id} eliminado correctamente"}
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}


