from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
#Aquí es donde se definen los modelos de la BD. Para ello, se 
#implementan los Objetos de Acceso a Datos (Data Access Object - DAO) usando la 
#librería SQLAlchemy.

class Tren(Base):
    __tablename__ = "TREN"

    MATRICULA = Column(String(20), primary_key=True)
    VAGON = Column(Integer, nullable=False)
    ASIENTO = Column(Integer, nullable=False)

    # Relationships
    viaje = relationship("Viaje", back_populates="tren")

