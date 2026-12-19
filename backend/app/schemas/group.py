from pydantic import BaseModel, Field

class GroupCreate(BaseModel):
    name: str = Field(min_length=3, max_length=80)
    creator: str = Field(min_length=1, max_length=60)
    budget: float = Field(gt=0)
    creator_budget: float = Field(gt=0)

class JoinRequest(BaseModel):
    name: str = Field(min_length=1, max_length=60)
    budget: float = Field(gt=0)

class MemberUpdate(BaseModel):
    budget: float | None = Field(default=None, gt=0)
    items: dict[str, int] | None = None

class MemberOut(BaseModel):
    id: int; name: str; budget: float; items: dict[str, int]; model_config = {"from_attributes": True}

class GroupOut(BaseModel):
    code: str; name: str; creator: str; budget: float; members: list[MemberOut]
    model_config = {"from_attributes": True}
