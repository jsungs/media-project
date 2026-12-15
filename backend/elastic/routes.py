import os
from fastapi import APIRouter, Form, Query, HTTPException
from DBConnection import get_elasticsearch
from ModelClass import SearchContent 
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

elastic_router = APIRouter(
    prefix="/elastic",
    tags=["elastic"]
)

# elasticsearch 추가 (2)
es = get_elasticsearch()
index_name = os.getenv("ES_INDEX", "contents")

@elastic_router.get("/")
def home():
    return {"message": "Elasticsearch 정상 실행"}


# 1. Elasticsearch 연결 확인
@elastic_router.get("/es/health")
def es_health():

    try:
        result = es.info()

        return {
            "status": "OK",
            "cluster_name": result["cluster_name"],
            "version": result["version"]["number"]
        }

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Elasticsearch 연결 실패"
        )


# 2. 전체 문서 검색
@elastic_router.get("/search/all")
def search_all():

    result = es.search(
        index=index_name,
        query={
            "match_all": {}
        },
        size=100,
        sort=[
            {"id": {"order": "desc"}}
        ]
    )

    documents = []

    for hit in result["hits"]["hits"]:
        documents.append(hit["_source"])

    return documents


# 3. 키워드 검색
@elastic_router.get("/search")
def search_keyword(keyword: str):

    result = es.search(
        index=index_name,
        query={
            "multi_match": {
                "query": keyword,
                "fields": ["title", "description"]
            }
        },
        size=10
    )

    documents = []

    for hit in result["hits"]["hits"]:
        documents.append({
            "_id": hit["_id"],
            "_score": hit["_score"],
            "data": hit["_source"]
        })

    return documents


# 4. 카테고리 검색
@elastic_router.get("/search/category/{category}")
def search_category(category: str):

    result = es.search(
        index=index_name,
        query={
            "term": {
                "category": category
            }
        },
        size=100
    )

    documents = []

    for hit in result["hits"]["hits"]:
        documents.append(hit["_source"])

    return documents


# 5. 문서 등록
@elastic_router.post("/search/documents", status_code=201)
def insert_document(content: SearchContent):

    document = {
        "id": content.id,
        "title": content.title,
        "category": content.category,
        "description": content.description,
        "regdate": datetime.now().isoformat()
    }

    result = es.index(
        index=index_name,
        id=str(content.id),
        document=document,
        refresh="wait_for"
    )

    return {
        "message": "Elasticsearch 문서 저장 완료",
        "_id": result["_id"],
        "result": result["result"]
    }


# 6. 문서 삭제
@elastic_router.delete("/search/documents/{id}")
def delete_document(id: int):

    from elasticsearch import NotFoundError

    try:
        result = es.delete(
            index=index_name,
            id=str(id),
            refresh="wait_for"
        )

    except NotFoundError:
        raise HTTPException(
            status_code=404,
            detail="문서가 존재하지 않습니다."
        )

    return {
        "message": "Elasticsearch 문서 삭제 완료",
        "_id": result["_id"],
        "result": result["result"]
    }
