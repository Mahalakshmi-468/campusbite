import random, string, time
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models import Group, Member
from app.schemas.group import GroupCreate, GroupOut, JoinRequest, MemberUpdate
from app.services.billing import bill

router = APIRouter(prefix="/api/groups", tags=["groups"])

def _get(db: Session, code: str) -> Group:
    g = db.scalar(select(Group).where(Group.code == code.upper()))
    if not g:
        raise HTTPException(404, "Group not found")
    return g

@router.post("", response_model=GroupOut, status_code=201)
def create(body: GroupCreate, db: Session = Depends(get_db)):
    code = "CB-" + "".join(random.choices(string.ascii_uppercase + string.digits, k=5))
    g = Group(code=code, name=body.name, creator=body.creator, budget=body.budget)
    g.members.append(Member(name=body.creator, budget=body.creator_budget, items={}))
    db.add(g); db.commit(); db.refresh(g)
    return g

@router.get("/{code}", response_model=GroupOut)
def read(code: str, db: Session = Depends(get_db)):
    return _get(db, code)

@router.post("/{code}/join", response_model=GroupOut)
def join(code: str, body: JoinRequest, db: Session = Depends(get_db)):
    g = _get(db, code)
    if any(m.name.lower() == body.name.lower() for m in g.members):
        raise HTTPException(409, "That name is already used in this group")
    g.members.append(Member(name=body.name, budget=body.budget, items={}))
    db.commit(); db.refresh(g)
    return g

@router.put("/{code}/members/{member_id}", response_model=GroupOut)
def update_member(code: str, member_id: int, body: MemberUpdate, db: Session = Depends(get_db)):
    g = _get(db, code)
    m = next((x for x in g.members if x.id == member_id), None)
    if not m:
        raise HTTPException(404, "Member not found")
    if body.budget is not None:
        m.budget = body.budget
    if body.items is not None:
        m.items = {k: v for k, v in body.items.items() if v > 0}
    db.commit(); db.refresh(g)
    return g

@router.post("/{code}/checkout")
def checkout(code: str, db: Session = Depends(get_db), prices: dict[str, float] | None = None):
    """Simulated checkout only. Prices come from the client catalogue in this prototype."""
    g = _get(db, code)
    prices = prices or {}
    sub = sum(prices.get(i, 0) * q for m in g.members for i, q in m.items.items())
    if not any(m.items for m in g.members):
        raise HTTPException(400, "Nothing in the cart")
    return {"order_id": f"CB{int(time.time()) % 10**8}", "bill": bill(sub),
            "notice": "This is a prototype simulation. No real food order or payment has been placed."}
