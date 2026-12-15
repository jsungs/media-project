from fastapi.middleware.cors import CORSMiddleware

from fastapi import FastAPI
from elastic.routes import  elastic_router
from mariadb.routes import  mariadb_router

# 2. FastAPI 객체 생성
app = FastAPI(
    title="뉴미디어 콘텐츠 관리 API",
    description="FastAPI와 MariaDB 연동 테스트",
    version="1.0.0"
)


# React 접속 허용 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:8000",
        "http://127.0.0.1:8080"

    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(elastic_router)
app.include_router(mariadb_router)

@app.get("/")
def home():
    return {"message": "FastAPI 서버 정상 실행"}

