from fastapi import FastAPI
from . import models, database
from .routes import user

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

app.include_router(user.router)

@app.get("/")
def read_root():
    return {"message": "GoldLedger API is live!"}
from .schemas import UserCreate, UserOut
from .models import User