from datetime import date
from pydantic import BaseModel, EmailStr, validator 
from typing import Literal
import re
#Aquí implementamos los diferentes Objetos de Transferencia de 
#Datos (Data Transfer Objects - DTOs) de nuestra aplicación, es decir, la 
#representación “pydántica” de los datos JSON que se intercambiarán a través de la 
#API FulREST de nuestro backend. 

class AdministradorBase(BaseModel):
    EMAIL: EmailStr  
    NOMBRE: str
    APELLIDOS: str
    DNI: str
    TELEFONO: str
    FECHA_NACIMIENTO: date
    PAIS: str
    CODIGO_POSTAL: str

    @validator("DNI")
    def validar_dni(cls, v):
        if not re.fullmatch(r"\d{8}[A-Za-z]", v):
            raise ValueError("Formato de DNI inválido (00000000X)")
        return v

    @validator("TELEFONO")
    def validar_telefono(cls, v):
        if not re.fullmatch(r"\d{9}", v):
            raise ValueError("El teléfono debe tener 9 dígitos")
        return v

    @validator("NOMBRE", "APELLIDOS")
    def no_numeros(cls, v):
        if any(char.isdigit() for char in v):
            raise ValueError("El nombre y los apellidos no deben contener números")
        return v

    @validator("CODIGO_POSTAL")
    def validar_codigo_postal(cls, v, values):
        pais = values.get("PAIS")
        if pais == "España":
            if not re.fullmatch(r"\d{5}", v):
                raise ValueError("Código postal inválido (00000)")
        return v

class AdministradorCreate(AdministradorBase):
    CONTRASEÑA: str

class AdministradorResponse(AdministradorBase):
    ID_ADMIN: int

class AdministradorLoginRequest(BaseModel):
    DNI: str
    CONTRASEÑA: str

class AdministradorLoginResponse(AdministradorResponse):
    tipo: Literal["administrador"]
