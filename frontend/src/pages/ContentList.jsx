import { useState, useEffect } from 'react';
import api from '../api/axios';

 function ContentList({ onSelect }) { 

    const [contents, setContents] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        selectAll();
    }, []);

    async function selectAll() {
        try {
            const response = await api.get('/mariadb/contents');
            setContents(response.data);
            setError('');
        } catch (error) {

            console.error(error);
            setError('콘텐츠 조회에 실패했습니다.');

        }
    }

    return (
        <section>

            <h2>콘텐츠 목록</h2>

            <button onClick={selectAll}>
                새로고침
            </button>

            {error && <p>{error}</p>}

            <table className="content-table">

                <thead>
                    <tr>
                        <th>번호</th>
                        <th>제목</th>
                        <th>카테고리</th>
                        <th>내용</th>
                    </tr>
                </thead>

                <tbody>

                    {contents.map((content) => (

                        <tr key={content.id}>
                            <td>{content.id}</td>
                            <td>
                                <a  href="#"
                                    className="title-link"
                                    onClick={() => onSelect(content.id)}
                                >
                                    {content.title}
                                </a>
                            </td>
                            <td>{content.category}</td>
                            <td>{content.description}</td>
                        </tr>

                    ))}

                </tbody>

            </table>

        </section>
    );
   }
 

export default ContentList;