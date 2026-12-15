# 3. MariaDB 연결 함수
import os
import pymysql
from elasticsearch import Elasticsearch
from dotenv import load_dotenv

load_dotenv()

def get_elasticsearch():
    return  Elasticsearch(
        os.getenv("ES_HOST", "http://127.0.0.1:9200"),
        request_timeout=10
    )


import os
import pymysql
from elasticsearch import Elasticsearch

def get_elasticsearch():
    return  Elasticsearch(
        os.getenv("ES_HOST", "http://127.0.0.1:9200"),
        request_timeout=10
    )

def get_connection():
    return pymysql.connect(
        host=os.getenv("DB_HOST", "127.0.0.1"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor,
        connect_timeout=5
    )

print("확인99 : ",get_connection())
