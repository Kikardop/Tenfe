from typing import List
from fastapi import FastAPI, Depends
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.database import get_db
from models import  Estacion
from schemas import EstacionCreate, EstacionResponse

app = FastAPI()
#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. 

@app.post("/estaciones/", response_model=EstacionResponse)
async def create_estacion(estacion: EstacionCreate, db: Session = Depends(get_db)):
    db_estacion = Estacion(**estacion.dict())
    try:
        db.add(db_estacion)
        db.commit()
        db.refresh(db_estacion)
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
    

@app.get("/estaciones/", response_model=List[EstacionResponse])
async def get_estaciones(db: Session = Depends(get_db)):
    return db.query(Estacion).all()

