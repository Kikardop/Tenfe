from typing import List
from fastapi import FastAPI,  Depends, APIRouter
import sqlalchemy
from sqlalchemy.orm import Session
from fastapiFolder.auth import is_admin_user
from fastapiFolder.main import app
from fastapiFolder.database import get_db
from tenfe.src.app.tren.models import Tren
from tenfe.src.app.tren.schemas import TrenCreate, TrenResponse
from tenfe.src.app.usuario.schemas import UsuarioBase
#En este archivo se implementan las funciones que atenderán cada 
#llamada a la API. from sqlalchemy.orm import Session


@app.get("/trenes/{matricula}", response_model=TrenResponse)
async def get_tren(matricula: str, db: Session = Depends(get_db),current_user: UsuarioBase = Depends(is_admin_user)):
    return db.query(Tren).filter(Tren.MATRICULA == matricula).first()

@app.post("/trenes", response_model=TrenResponse)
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

@app.get("/trenes", response_model=List[TrenResponse])
async def list_trenes(db: Session = Depends(get_db),current_user: UsuarioBase = Depends(is_admin_user)):
    return db.query(Tren).all()
    