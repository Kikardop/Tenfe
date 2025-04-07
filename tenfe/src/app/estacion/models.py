from sqlalchemy import Column, String
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base


class Estacion(Base):
    __tablename__ = "ESTACION"

    NOMBRE = Column(String(50),primary_key=True,)
    CIUDAD = Column(String(50), nullable=False)
    CODIGO_POSTAL = Column(String(10), nullable=False)

    # Relationships
    origen = relationship("Viaje",foreign_keys="[Viaje.ORIGEN]", back_populates="origen")
    destino = relationship("Viaje",foreign_keys="[Viaje.DESTINO]", back_populates="destino")
