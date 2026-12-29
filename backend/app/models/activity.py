from sqlalchemy import Column, Integer, String, Numeric, DateTime, func

from app.database.database import Base


class ActivityLog(Base):

    __tablename__ = "activity_logs"

    id = Column(Integer, primary_key=True, index=True)

    activity = Column(String(100), nullable=False)

    hours = Column(Numeric(4, 2), nullable=False)

    logged_at = Column(DateTime, server_default=func.now())