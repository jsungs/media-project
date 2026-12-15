import { useState } from 'react';
import ContentList from './pages/ContentList';
import ContentDetail from './pages/ContentDetail';
import './App.css';

function App() {

    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState('home');
    const [selectedId, setSelectedId] = useState(null);

    function searchContent() {
        alert('검색어 : ' + keyword);
    }

    function showDetail(id) {
        setSelectedId(id);
        setPage('detail');
    }

    return (
        <div className="container">

            <header>
                <h1>뉴미디어 콘텐츠 관리 서비스</h1>
                <p>React + FastAPI + MariaDB</p>
            </header>

            <nav>
                <button onClick={() => setPage('home')}>
                    홈
                </button>

                <button onClick={() => setPage('list')}>
                    콘텐츠 목록
                </button>

                <button>콘텐츠 등록</button>
                <button>콘텐츠 검색</button>
            </nav>

                    <main>

                {page === 'home' && (

                    <>

                        <section className="search-box">

                            <h2>콘텐츠 검색</h2>

                            <input
                                type="text"
                                placeholder="검색어를 입력하세요."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />

                            <button onClick={searchContent}>
                                검색
                            </button>

                        </section>

                        <section className="service-list">

                            <div className="service-card">
                                <h3>MariaDB</h3>
                                <p>콘텐츠 등록 및 관리</p>
                            </div>

                            <div className="service-card">
                                <h3>Elasticsearch</h3>
                                <p>콘텐츠 검색 및 추천</p>
                            </div>

                            <div className="service-card">
                                <h3>FastAPI</h3>
                                <p>REST API 서비스</p>
                            </div>

                        </section>

                    </>

                )}

                {page === 'list' && (
                    <ContentList onSelect={showDetail} />
                )}
                
                {page === 'detail' && (
                    <ContentDetail
                        id={selectedId}
                        onBack={() => setPage('list')}
                    />
                )}

            </main>

            <footer> 뉴미디어 콘텐츠 추천 서비스 </footer>

        </div>
    );
}

