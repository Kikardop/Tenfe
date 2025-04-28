from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
from tenfe.src.app.usuario.models import Usuario


class Historial(Base):
    __tablename__ = "HISTORIAL"

    ID_HISTORIAL = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO   = Column(Integer, ForeignKey("USUARIO.ID_USUARIO"), nullable=False, unique=True)

    # Relación inversa: cada Historial apunta a su Usuario
    usuario = relationship(
        "Usuario",            # nombre en cadena, para evitar import circular
        back_populates="historial"
    )

    # Relación 1:N con Billete
    billetes = relationship(
        "Billete",
        back_populates="historial",
        cascade="all, delete-orphan"
    )