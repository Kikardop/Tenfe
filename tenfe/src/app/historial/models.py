from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
#Aquí es donde se definen los modelos de la BD. Para ello, se 
#implementan los Objetos de Acceso a Datos (Data Access Object - DAO) usando la 
#librería SQLAlchemy.

class Historial(Base):
    __tablename__ = "HISTORIAL"

    ID_HISTORIAL = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO = Column(Integer, ForeignKey("USUARIO.ID_USUARIO"), nullable=False)
    ID_BILLETE = Column(Integer, ForeignKey("BILLETE.ID_BILLETE"), nullable=False)
    #FECHA = Column(Date, nullable=False) - NO TIENE SENTIDO GUARDAR LA FECHA DE CREACION DEL HISTORIAL (?)

     # Relationships
    usuario = relationship("Usuario", back_populates="historial")
    billete = relationship("Billete", back_populates="historial")
