from pydantic import BaseModel
from tenfe.src.app.billete.schemas import BilleteResponse

# Modelos Pydantic para Historial
class HistorialBase(BaseModel):
    ID_USUARIO: int

class HistorialCreate(HistorialBase):
    pass

class HistorialResponse(HistorialBase):
    ID_HISTORIAL: int

    class Config:
        orm_mode = True
