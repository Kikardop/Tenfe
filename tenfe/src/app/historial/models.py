from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship
from fastapiFolder.database import Base
from tenfe.src.app.usuario.models import Usuario
from tenfe.src.app.billete.models import Billete


class Historial(Base):
    __tablename__ = "HISTORIAL"

    ID_HISTORIAL = Column(Integer, primary_key=True, autoincrement=True)
    ID_USUARIO = Column(Integer, ForeignKey(Usuario.ID_USUARIO), nullable=False)
    ID_BILLETE = Column(Integer, ForeignKey(Billete.ID_BILLETE), nullable=False)

     # Relationships
    usuario = relationship("Usuario", back_populates="historial")
    billete = relationship("Billete", back_populates="historial")
