import pymysql
from fastapi import APIRouter, Form, Query, HTTPException
from DBConnection import get_connection
from ModelClass import Content

mariadb_router = APIRouter(
    prefix="/mariadb",
    tags=["mariadb"]
)

# 5. 기본 페이지
@mariadb_router.get("/")
def home():
    return {"message": "Mariadb 정상 실행"}


# 6. MariaDB 연결 확인
@mariadb_router.get("/db/health")
def db_health():

    try:
        with get_connection() as conn:
            with conn.cursor() as cursor:
                cursor.execute("SELECT VERSION() AS version")
                result = cursor.fetchone()

        return {
            "status": "OK",
            "database": "MariaDB",
            "version": result["version"]
        }

    except pymysql.MySQLError:
        raise HTTPException(
            status_code=503,
            detail="MariaDB 연결 실패"
        )


# 7. 전체 콘텐츠 조회
@mariadb_router.get("/contents")
def select_all():

    with get_connection() as conn:
        with conn.cursor() as cursor:

            sql = """
                SELECT *
                FROM contents
                ORDER BY id asc
            """

            cursor.execute(sql)
            result = cursor.fetchall()

    return result


# 8. 개별 콘텐츠 조회
@mariadb_router.get("/contents/{id}")
def select_one(id: int):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            sql = """
                SELECT *
                FROM contents
                WHERE id = %s
            """

            cursor.execute(sql, (id,))
            result = cursor.fetchone()

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="콘텐츠가 존재하지 않습니다."
        )

    return result


# 9. 콘텐츠 등록
@mariadb_router.post("/contents", status_code=201)
def insert_content(content: Content):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            sql = """
                INSERT INTO contents
                (title, category, description)
                VALUES (%s, %s, %s)
            """

            cursor.execute(
                sql,
                (
                    content.title,
                    content.category,
                    content.description
                )
            )

            id = cursor.lastrowid
            conn.commit()

    return {
        "message": "콘텐츠 등록 완료",
        "id": id
    }


# 10. 콘텐츠 수정
@mariadb_router.put("/contents/{id}")
def update_content(id: int, content: Content):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            # 기존 데이터 확인
            cursor.execute(
                "SELECT id FROM contents WHERE id = %s FOR UPDATE",
                (id,)
            )

            if cursor.fetchone() is None:
                raise HTTPException(
                    status_code=404,
                    detail="콘텐츠가 존재하지 않습니다."
                )

            sql = """
                UPDATE contents
                SET title = %s,
                    category = %s,
                    description = %s
                WHERE id = %s
            """

            cursor.execute(
                sql,
                (
                    content.title,
                    content.category,
                    content.description,
                    id
                )
            )

            conn.commit()

    return {
        "message": "콘텐츠 수정 완료",
        "id": id
    }


# 11. 콘텐츠 삭제
@mariadb_router.delete("/contents/{id}")
def delete_content(id: int):

    with get_connection() as conn:
        with conn.cursor() as cursor:

            sql = """
                DELETE FROM contents
                WHERE id = %s
            """

            cursor.execute(sql, (id,))

            if cursor.rowcount == 0:
                raise HTTPException(
                    status_code=404,
                    detail="콘텐츠가 존재하지 않습니다."
                )

            conn.commit()

    return {
        "message": "콘텐츠 삭제 완료",
        "id": id
    }
