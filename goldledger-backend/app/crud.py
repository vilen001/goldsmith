from sqlalchemy.orm import Session
from . import models, schemas

# Customers
def get_customers(db: Session):
    return db.query(models.Customer).all()

def create_customer(db: Session, customer: schemas.CustomerCreate):
    db_customer = models.Customer(**customer.dict())
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return db_customer

# Transactions
def create_transaction(db: Session, transaction: schemas.TransactionCreate, customer_id: int):
    db_transaction = models.Transaction(**transaction.dict(), customer_id=customer_id)
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    return db_transaction
