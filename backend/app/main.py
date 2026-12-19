import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.session import Base, engine
from app import models  # noqa: F401  (registers tables)
from app.api.groups import router

Base.metadata.create_all(engine)
app = FastAPI(title="CampusBite API (prototype)", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:5173").split(","),
                   allow_methods=["*"], allow_headers=["*"])
app.include_router(router)

@app.get("/api/health")
def health():
    return {"status": "ok", "mode": "demo-data"}
