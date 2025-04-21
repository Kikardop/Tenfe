from fastapi import FastAPI, APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from datetime import date
from typing import List
from urllib.parse import unquote
import sqlalchemy

from fastapiFolder.database import get_db
from models import Viaje
from schemas import ViajeCreate, ViajeResponse


router = APIRouter()
#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 

#CRUD VIAJES -------------------------------------------------------------------------------------------------------------------------------

#Añadir viajes
@router.post("/viajes/", response_model=ViajeResponse)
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
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}


#Obtener viaje dado un id_viaje
@router.get("/viajes/{trip_id}", response_model=List[ViajeResponse])
async def get_viajes(trip_id: int, db: Session = Depends(get_db)):
    db_trip = db.query(Viaje).filter(Viaje.ID_VIAJE == trip_id).first()
    if not db_trip:
        raise HTTPException(status_code=401, detail="Viaje no encontrado")
     
    return db_trip


#Buscar viajes por origen, destino y fecha
@router.get("/viajes/buscar/{origen}/{destino}/{fecha}", response_model=List[ViajeResponse])
async def get_viajes_odf(origen: str, destino: str,fecha : date, db: Session = Depends(get_db)):
    origen = unquote(origen)
    destino = unquote(destino)

    db_viajes = db.query(Viaje).filter(Viaje.ORIGEN == origen, Viaje.DESTINO == destino, Viaje.FECHA == fecha).all()
    if not db_viajes:
        raise HTTPException(status_code=404, detail="No se encontraron viajes")
    
    return db_viajes

#Eliminar Viajes
@router.delete("viajes/{trip_id}")
async def delete_viaje(trip_id: int,  db: Session = Depends(get_db)):
    db_viaje= db.query(Viaje).filter(Viaje.ID_VIAJE==trip_id).first
    if not db_viaje:
        raise HTTPException(status_code=404, detail="Viaje no encontrado")
    
    try:
        db.delete(db_viaje)
        db.commit()
        return {"message": f"Viaje con ID {trip_id} eliminado correctamente"}
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
        
#Modificar viaje
@router.put("/viajes/{trip_id}", response_model=ViajeResponse)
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
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}


app = FastAPI()

app.include_router(router)