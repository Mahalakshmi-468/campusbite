from sqlalchemy import ForeignKey, JSON, String, Float
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.session import Base

class Group(Base):
    __tablename__ = "groups"
    id: Mapped[int] = mapped_column(primary_key=True)
    code: Mapped[str] = mapped_column(String(12), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(80))
    creator: Mapped[str] = mapped_column(String(60))
    budget: Mapped[float] = mapped_column(Float)
    members: Mapped[list["Member"]] = relationship(back_populates="group", cascade="all, delete-orphan")

class Member(Base):
    __tablename__ = "members"
    id: Mapped[int] = mapped_column(primary_key=True)
    group_id: Mapped[int] = mapped_column(ForeignKey("groups.id"))
    name: Mapped[str] = mapped_column(String(60))
    budget: Mapped[float] = mapped_column(Float)
    items: Mapped[dict] = mapped_column(JSON, default=dict)  # {food_id: quantity}
    group: Mapped[Group] = relationship(back_populates="members")
