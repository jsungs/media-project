import { useState, useEffect } from 'react';
import api from '../api/axios';

function ContentDetail({ id, onBack }) {

    const [content, setContent] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {

        async function selectOne() {

            try {

                const response = await api.get(
                    `/mariadb/contents/${id}`
                );

                setContent(response.data);

            } catch (error) {

                console.error(error);
                setError('콘텐츠 조회에 실패했습니다.');

            }
        }

        selectOne();

    }, [id]);

    return (
        <section className="content-detail">

            <h2>콘텐츠 상세 조회</h2>

            {error && <p>{error}</p>}

            {!content && !error && <p>조회 중입니다.</p>}

            {content && (

                <table className="detail-table">

                    <tbody>
                        <tr>
                            <th>번호</th>
                            <td>{content.id}</td>
                        </tr>

                        <tr>
                            <th>제목</th>
                            <td>{content.title}</td>
                        </tr>

                        <tr>
                            <th>카테고리</th>
                            <td>{content.category}</td>
                        </tr>

                        <tr>
                            <th>내용</th>
                            <td>{content.description}</td>
                        </tr>
                    </tbody>

                </table>

            )}

            <button onClick={onBack}>
                목록으로 돌아가기
            </button>

        </section>
    );
}
export default ContentDetail;