from pydantic import BaseModel
#Aquí implementamos los diferentes Objetos de Transferencia de 
#Datos (Data Transfer Objects - DTOs) de nuestra aplicación, es decir, la 
#representación “pydántica” de los datos JSON que se intercambiarán a través de la 
#API FulREST de nuestro backend. 

# Modelos Pydantic para Estaciones
class EstacionBase(BaseModel):
    NOMBRE: str
    CIUDAD: str
    CODIGO_POSTAL: str

    class Config:
        orm_mode = True

class EstacionCreate(EstacionBase):
    pass

class EstacionResponse(EstacionBase):
    ID_ESTACION: int
