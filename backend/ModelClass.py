from pydantic import BaseModel, Field

# 콘텐츠 입력 데이터 모델
class Content(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    category: str | None = Field(default=None, max_length=100)
    description: str | None = None

# elasticsearch 추가 (3)
class SearchContent(BaseModel):
    id: int
    title: str = Field(min_length=1, max_length=200)
    category: str | None = None
    description: str | None = None
