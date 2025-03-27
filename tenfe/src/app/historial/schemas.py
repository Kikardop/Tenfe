from pydantic import BaseModel
#Aquí implementamos los diferentes Objetos de Transferencia de 
#Datos (Data Transfer Objects - DTOs) de nuestra aplicación, es decir, la 
#representación “pydántica” de los datos JSON que se intercambiarán a través de la 
#API FulREST de nuestro backend. 

# Modelos Pydantic para Historial
class HistorialBase(BaseModel):
    ID_USUARIO: int
    ID_BILLETE: int

    class Config:
        orm_mode = True

class HistorialCreate(HistorialBase):
    pass

class HistorialResponse(HistorialBase):
    ID_HISTORIAL: int

