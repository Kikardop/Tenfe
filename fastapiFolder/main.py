from typing import List
from datetime import date
from fastapi import FastAPI, HTTPException, Depends
from passlib.context import CryptContext
from typing import Optional
from pydantic import BaseModel, EmailStr
from datetime import date
from sqlalchemy.orm import Session
from database import *



#Para probar poner: uvicorn fastapiFolder.main:app --reload
#fastapiFolder.main es la ruta en el proyecto de este archivo main.py y app es el inicializador de fastapi que está mas abajo

#los numeros de las excepciones me los he inventado un poco, no se si asi funcionan o si dan problema

# Pydantic Models

class UsuarioBase(BaseModel): #Esto es lo que se espera por defecto(EmailStr comprueba que el email tiene formato de email)
    #EMAIL: EmailStr
    #NOMBRE: str
    #APELLIDOS: str

#Como todos los atributos son not null se esperarían por defecto todos no??
    EMAIL: EmailStr  
    NOMBRE: str
    APELLIDOS: str
    DNI: str
    TELEFONO: str
    FECHA_NACIMIENTO: date
    PAIS: str
    CODIGO_POSTAL: str
    class Config:
        from_attributes = True

class UsuarioCreate(UsuarioBase): #Esto es para contraseñas
    CONTRASEÑA: str 

class UsuarioResponse(UsuarioBase): #Esto es lo que se devuelve
    ID_USUARIO: int
    
class AdministradorBase(BaseModel):
    EMAIL: EmailStr  
    NOMBRE: str
    APELLIDOS: str
    DNI: str
    TELEFONO: str
    FECHA_NACIMIENTO: date
    PAIS: str
    CODIGO_POSTAL: str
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


class ReservaBase(BaseModel):
    ID_VIAJE: int
    ID_USUARIO:int
    ID_RESERVA: int
    ESTADO: str
    class Config:
        from_attributes = True

class ReservaCreate(ReservaBase):
    ID_VIAJE: int
    ID_USUARIO:int

class ReservaResponse(ReservaBase):
    ID_RESERVA: int

class HistorialBase(BaseModel):
    ID_USUARIO: int
    ID_RESERVA: int
    class Config:
        from_attributes = True

class HistorialCreate(HistorialBase):
    pass

class HistorialResponde(HistorialBase):
    ID_HISTORIAL: int


# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

app = FastAPI(docs_url="/doc")


@app.get("/")
def read_root():
    return {"message": "¡Hola, Mundo!"} #Primera seccion que sale en fastapi para probar simplemente

#CRUD USUARIOS -------------------------------------------------------------------------------------------------------------------------------

#Registro de usuarios
@app.post("/usuarios/", response_model=UsuarioResponse)
async def create_usuario(user: UsuarioCreate, db: Session = Depends(get_db)):
    db_user_email = db.query(Usuario).filter(Usuario.EMAIL == user.EMAIL).first()
    if db_user_email:
            raise HTTPException(status_code=400, detail="El email ya está registrado.")

    db_user_dni = db.query(Usuario).filter(Usuario.DNI == user.DNI).first()
    if db_user_dni:
        raise HTTPException(status_code=400, detail="El DNI ya está registrado.")
    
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
        CODIGO_POSTAL=user.CODIGO_POSTAL
    )
    try:

        db_historial = Historial(
            ID_USUARIO=db_user.ID_USUARIO,  
            ID_RESERVA=None,  
        )
        db.add(db_historial)
        db.commit()
        db.refresh(db_historial)

        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))
    


#Inicio de sesión
@app.get("/usuarios/{user_id}", response_model=List[UsuarioResponse])
async def get_usuario(user_id: int, db: Session = Depends(get_db)):
    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == user_id.ID_USUARIO).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Usuario no encontrado")
     
    return db_user
    
#Editar perfil de usuario
@app.put("/usuarios/{user_id}", response_model=UsuarioResponse)
async def update_usuario(user_id: int, user: UsuarioCreate, db: Session = Depends(get_db)):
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
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))
        
#Eliminar perfil de usuario
@app.delete("/usuarios/{user_id}")
async def delete_usuario(user_id: int, db: Session = Depends(get_db)):
    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    try:
        db_historial = db.query(Historial).filter(Historial.ID_USUARIO == user_id).all()
        for historial in db_historial:
            db.delete(historial)

        db.delete(db_user)
        db.commit()
        return {"message": f"Usuario con ID {user_id} eliminado correctamente"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))





#CRUD ADMINISTRADORES -------------------------------------------------------------------------------------------------------------------------------

#Crear Administrador
@app.post("/administradores/", response_model=AdministradorResponse)
async def create_administrador(admin: AdministradorCreate, db: Session = Depends(get_db)):
    
    admin_mail= db.query(Administrador).filter(Administrador.EMAIL==admin.EMAIL).first
    if(admin_mail):
        raise HTTPException(status_code=400, detail="El email ya está registrado.")
    dni_admin= db.query(Administrador).filter(Administrador.DNI==admin.DNI).first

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
    db.add(db_admin)
    db.commit()
    db.refresh(db_admin)
    return db_admin

#Inicio sesion (Admin)
@app.get("/administradores/", response_model=List[AdministradorResponse])
async def get_administradores(db: Session = Depends(get_db)):
    return db.query(Administrador).all()




#CRUD ESTACIONES -------------------------------------------------------------------------------------------------------------------------------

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


#CRUD VIAJES -------------------------------------------------------------------------------------------------------------------------------

#Añadir viajes
@app.post("/viajes/", response_model=ViajeResponse)
async def create_viaje(trip: ViajeCreate, db: Session = Depends(get_db)):

    db_trip_origen = db.query(Viaje).filter(Viaje.ORIGEN == trip.ORIGEN).first()
    if not db_trip_origen:
        raise HTTPException(status_code=402, detail="La ciudad de origen no existe.")

    db_trip_destino = db.query(Viaje).filter(Viaje.DESTINO == trip.DESTINO).first()
    if not db_trip_destino:
        raise HTTPException(status_code=402, detail="La ciudad de destino no existe.")
    
    db_trip_matricula = db.query(Viaje).filter(Viaje.MATRICULA_TREN == trip.MATRICULA_TREN).first()
    if not db_trip_matricula:
        raise HTTPException(status_code=402, detail="La matricula insertada no se encuentra en la base de datos")

    if trip.PRECIO <= 0:
        raise HTTPException(status_code=400, detail="El precio debe ser un valor positivo.")

    db_viaje = Viaje(
        ORIGEN=trip.ORIGEN,
        DESTINO=trip.DESTINO,
        HORA=trip.HORA,
        FECHA=trip.FECHA,
        PRECIO=trip.PRECIO,
        MATRICULA_TREN=trip.MATRICULA_TREN,
        RETRASO=trip.RETRASO
    )
    try:
        db.add(db_viaje)
        db.commit()
        db.refresh(db_viaje)
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=402, detail=str(e))


#Buscar viajes
@app.get("/viajes/{trip_id}", response_model=List[ViajeResponse])
async def get_viajes(trip_id: int, db: Session = Depends(get_db)):
    db_trip = db.query(Viaje).filter(Viaje.ID_VIAJE == trip_id.ID_VIAJE).first()
    if not db_trip:
        raise HTTPException(status_code=401, detail="Viaje no encontrado")
     
    return db_trip


#Eliminar Viajes
@app.delete("viajes/{trip_id}")
async def delete_viaje(trip_id: int,  db: Session = Depends(get_db)):
    db_viaje= db.query(Viaje).filter(Viaje.ID_VIAJE==trip_id).first
    if not db_viaje:
        raise HTTPException(status_code=404, detail="Viaje no encontrado")
    
    try:
        db.delete(db_viaje)
        db.commit()
        return {"message": f"Viaje con ID {trip_id} eliminado correctamente"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))
        
#Modificar viaje
@app.put("/viajes/{trip_id}", response_model=ViajeResponse)
async def update_viaje(trip_id: int, trip: ViajeCreate, db: Session = Depends(get_db)):
    db_trip = db.query(Viaje).filter(Viaje.ID_VIAJE == trip_id).first()
    if not db_trip:
        raise HTTPException(status_code=404, detail="Viaje no encontrado")

    db_trip.ORIGEN = trip.ORIGEN
    db_trip.DESTINO = trip.DESTINO
    db_trip.HORA = trip.HORA
    db_trip.FECHA = trip.FECHA
    db_trip.PRECIO = trip.PRECIO
    db_trip.MATRICULA_TREN = trip.MATRICULA_TREN
    db_trip.RETRASO = trip.RETRASO

    try:
        db.commit()
        db.refresh(db_trip)
        return db_trip
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))
        
#Avisar de retrasos
@app.put("/viajes/{trip_id}/retraso", response_model=ViajeResponse)
async def avisar_retraso(trip_id: int, retraso: int, db: Session = Depends(get_db)):
    db_trip = db.query(Viaje).filter(Viaje.ID_VIAJE == trip_id).first()
    if not db_trip:
        raise HTTPException(status_code=404, detail="Viaje no encontrado")

    db_trip.RETRASO = retraso  # Actualizamos el retraso
    try:
        db.commit()
        db.refresh(db_trip)
        return db_trip
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))


#CRUD HISTORIAL -------------------------------------------------------------------------------------------------------------------------------

#Crear historial - se llama en create_user
@app.post("/historiales/", response_model=HistorialResponde)
async def create_historial(historial: HistorialCreate, db: Session = Depends(get_db)):
    db_historial = Historial(
        ID_USUARIO=historial.ID_USUARIO,
        ID_RESERVA=historial.ID_RESERVA,
    )
    try:
        db.add(db_historial)
        db.commit()
        db.refresh(db_historial)
        return db_historial
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

#Obtener historial
@app.get("/historiales/{user_id}", response_model=List[HistorialResponde])
async def get_historial(user_id: int, db: Session = Depends(get_db)):
    historial = db.query(Historial).filter(Historial.ID_USUARIO == user_id).all()
    if not historial:
        raise HTTPException(status_code=404, detail="No hay historial para este usuario")
    return historial


# Añadir reserva al historial - se llama en create_reserva
@app.post("/historiales/{user_id}/reservas/", response_model=HistorialResponde)
async def add_reserva(user_id: int, historial: HistorialCreate, db: Session = Depends(get_db)):
    db_historial = Historial(
        ID_USUARIO=user_id,
        ID_RESERVA=historial.ID_RESERVA,
    )
    try:
        db.add(db_historial)
        db.commit()
        db.refresh(db_historial)
        return db_historial
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

#Eliminar historial - se llama en delete_user
@app.delete("/historiales/{user_id}")
async def delete_historial(user_id: int, db: Session = Depends(get_db)):
    historial = db.query(Historial).filter(Historial.ID_USUARIO == user_id).all()
    if not historial:
        raise HTTPException(status_code=404, detail="No hay historial para este usuario")
    
    try:
        for record in historial:
            db.delete(record)
        db.commit()
        return {"message": f"Historial del usuario {user_id} eliminado correctamente"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))


#CRUD RESERVAS -------------------------------------------------------------------------------------------------------------------------------

#Reservar viajes
@app.post("/reservas/", response_model=ReservaResponse)
async def create_reserva(reserva: ReservaCreate, historial: HistorialResponde, db: Session = Depends(get_db)):

    db_trip = db.query(Viaje).filter(Viaje.ID_VIAJE == reserva.ID_VIAJE).first()
    if not db_trip:
        raise HTTPException(status_code=404, detail="Viaje no encontrado")

    db_user = db.query(Usuario).filter(Usuario.ID_USUARIO == reserva.ID_USUARIO).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    db_historial = db.query(Historial).filter(Historial.ID_USUARIO == historial.ID_USUARIO).first()
    if not db_historial:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    db_reserva = Reservas(
        ID_VIAJE=reserva.ID_VIAJE,
        ID_USUARIO=reserva.ID_USUARIO
    )

    try:
    
        db.add(db_reserva)
        db.commit()
        db.refresh(db_reserva)

        db_historial = Historial(
            ID_HISTORIAL=db_historial.ID_HISTORIAL,
            ID_USUARIO=reserva.ID_USUARIO,
            ID_RESERVA=db_reserva.ID_RESERVA,
        )
        
        db.add(db_historial)
        db.commit()
        db.refresh(db_historial)

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=404, detail=str(e))

    return db_reserva

#MODIFICAR HORA RESERVAS - Realmente modificar el id_viaje por un nuevo
@app.put("/reservas/{id_reserva}", response_model=ReservaResponse)
async def update_reserva(id_reserva: int, new_id_viaje: int, db: Session = Depends(get_db)):

    db_reserva = db.query(Reservas).filter(Reservas.ID_RESERVA == id_reserva).first()
    if not db_reserva:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")

    db_viaje_actual = db.query(Viaje).filter(Viaje.ID_VIAJE == db_reserva.ID_VIAJE).first()
    if not db_viaje_actual:
        raise HTTPException(status_code=404, detail="El viaje actual no existe.")

    db_viaje_nuevo = db.query(Viaje).filter(Viaje.ID_VIAJE == new_id_viaje).first()
    if not db_viaje_nuevo:
        raise HTTPException(status_code=404, detail="El nuevo viaje no existe.")
    
    #Obtenemos viaje actual y el nuevo para comprobar si son del mismo día ya que esa era la condición para poder modificar reservas
    if db_viaje_actual.FECHA != db_viaje_nuevo.FECHA:
        raise HTTPException(status_code=400,detail="Solo puedes cambiar a un viaje con la misma fecha ({db_viaje_actual.FECHA}).")

    db_reserva.ID_VIAJE = new_id_viaje

    try:
        db.commit()
        db.refresh(db_reserva)
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

    return db_reserva
    
#Cancelar reserva
@app.delete("/reservas/{reserva_id}")
async def cancelar_reserva(reserva_id: int, db: Session = Depends(get_db)):
    db_reserva = db.query(Reservas).filter(Reservas.ID_RESERVA == reserva_id).first()
    if not db_reserva:
        raise HTTPException(status_code=404, detail="Reserva no encontrada")
    
    try:
        db.delete(db_reserva)
        db.commit()
        return {"message": f"Reserva con ID {reserva_id} cancelada correctamente"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))
        



