from pydantic import BaseModel
#Aquí implementamos los diferentes Objetos de Transferencia de 
#Datos (Data Transfer Objects - DTOs) de nuestra aplicación, es decir, la 
#representación “pydántica” de los datos JSON que se intercambiarán a través de la 
#API FulREST de nuestro backend. 


class TrenBase(BaseModel):
    VAGON: int
    ASIENTO: int

class TrenCreate(TrenBase):
    MATRICULA: str  # Campo requerido para crear un tren

class TrenResponse(TrenBase):
    MATRICULA: str

    class Config:
        orm_mode = True