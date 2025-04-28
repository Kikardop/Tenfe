from pydantic import BaseModel
from tenfe.src.app.billete.schemas import BilleteResponse

# Modelos Pydantic para Historial
class HistorialBase(BaseModel):
    ID_USUARIO: int

class HistorialCreate(HistorialBase):
    pass

class HistorialResponse(HistorialBase):
    ID_HISTORIAL: int
    billetes:     list[BilleteResponse]    # anidamos la lista de billetes

    class Config:
        orm_mode = True
