from pydantic import BaseModel


class TrenBase(BaseModel):
    VAGON: int
    ASIENTO: int

class TrenCreate(TrenBase):
    MATRICULA: str  # Campo requerido para crear un tren

class TrenResponse(TrenBase):
    MATRICULA: str

    class Config:
        orm_mode = True