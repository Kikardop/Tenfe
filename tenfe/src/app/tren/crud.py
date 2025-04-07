from typing import List
from fastapi import FastAPI,  Depends
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.database import get_db
from models import Tren
from schemas import TrenCreate, TrenResponse
#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. from sqlalchemy.orm import Session
app=FastAPI()

@app.get("/trenes/", response_model=List[TrenResponse])
async def get_tren(matricula: str, db: Session = Depends(get_db)):
    return db.query(Tren).filter(Tren.MATRICULA == matricula).first()

@app.post("/trenes/", response_model=TrenResponse)
async def create_tren(tren: TrenCreate,db: Session = Depends(get_db)):
    db_tren = Tren(
        MATRICULA=tren.MATRICULA,
        VAGON=tren.VAGON,
        ASIENTO=tren.ASIENTO
    )
    try:
        db.add(db_tren)
        db.commit()
        db.refresh(db_tren)
        return db_tren
    except sqlalchemy.exc.SQLAlchemyError as e:
        db.rollback()
        return {"error": str(e), "status_code": 400}
    