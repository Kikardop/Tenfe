from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
#Aquí es donde se definen los modelos de la BD. Para ello, se 
#implementan los Objetos de Acceso a Datos (Data Access Object - DAO) usando la 
#librería SQLAlchemy.

class Estacion(Base):
    __tablename__ = "ESTACION"

    ID_ESTACION = Column(Integer, primary_key=True, autoincrement=True)
    NOMBRE = Column(String(50), nullable=False)
    CIUDAD = Column(String(50), nullable=False)
    CODIGO_POSTAL = Column(String(10), nullable=False)

    # Relationships
    origen = relationship("Viaje",foreign_keys="[Viaje.ORIGEN]", back_populates="origen")
    destino = relationship("Viaje",foreign_keys="[Viaje.DESTINO]", back_populates="destino")
