from sqlalchemy import Column, Integer, String, Date
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
#Aquí es donde se definen los modelos de la BD. Para ello, se 
#implementan los Objetos de Acceso a Datos (Data Access Object - DAO) usando la 
#librería SQLAlchemy.

class Usuario(Base):
    __tablename__ = "USUARIO"

    ID_USUARIO = Column(Integer, primary_key=True, autoincrement=True)
    DNI = Column(String(20), unique=True, nullable=False)
    EMAIL = Column(String(100), unique=True, nullable=False)
    CONTRASEÑA = Column(String(255), nullable=False)
    TELEFONO = Column(String(20), nullable=False)
    NOMBRE = Column(String(50), nullable=False)
    APELLIDOS = Column(String(100), nullable=False)
    FECHA_NACIMIENTO = Column(Date, nullable=True)
    PAIS = Column(String(50), nullable=True)
    CODIGO_POSTAL = Column(String(10), nullable=True)

    # Relationships
    billete = relationship("Billete", back_populates="usuario")
    historial = relationship("Historial", back_populates="usuario")
