import { useState,useEffect } from 'react';
import '../src/main.css';
import api from '../src/api/axios';
import Edit from './Edit';
import DataTable from 'datatables.net-react';
import DT from 'datatables.net-dt';
import 'datatables.net-dt/css/dataTables.dataTables.css';

DataTable.use(DT);


function Select(){
    const[result,setResult]=useState('');
    const[page,setPage]=useState('');
    const[Contents,setContents]=useState([]);
    const [selectedId, setSelectedId] = useState(null);
        useEffect(() => {
        selectAll();
    }, [])
     const columns = [
        {data: 'id', title: '아이디'},
        {data: 'title', title: '제목'},
        {data: 'category', title: '카테고리'},
        {data: 'description', title: '내용'},
        {
            data: null,
            title: '삭제',
            orderable: false,
            searchable: false
        }   
    ];

    const options = {

        pageLength: 10,
        lengthMenu: [10, 25, 50, 100],

        searching: true,
        ordering: true,
        paging: true,

        order: [[0, 'desc']],

        language: {
            search: '검색:',
            lengthMenu: '_MENU_ 개씩 보기',
            info: '전체 _TOTAL_개 중 _START_ ~ _END_',
            infoEmpty: '데이터가 없습니다.',
            zeroRecords: '검색 결과가 없습니다.',
            emptyTable: '콘텐츠가 없습니다.',

            paginate: {
                first: '처음',
                last: '마지막',
                next: '다음',
                previous: '이전'
            }
        }
    };
    async function selectAll(){
        try{
            const response = await api.get('/mariadb/contents');
            
            setResult('콘텐츠 조회 성공!!');

            setContents(response.data);

        }catch(error){
            console.error(error);
            setResult('콘텐츠 조회에 실패했습니다');
        }


    }
    async function deleteContent(id) {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
        return;
    }

    try {
        await api.delete(`/mariadb/contents/${id}`);

        setContents(prev =>
            prev.filter(content => content.id !== id)
        );

        setResult('게시글 삭제 성공!!');
        alert('게시글을 삭제했습니다.');

    } catch (error) {
        console.error(error);
        setResult('게시글 삭제에 실패했습니다.');
    }
}
    return (

        <main>
            <section>
                {page === 'Edit' && <Edit id={selectedId} 
                onBack={async () => { setPage('list'); await selectAll(); }} />}
                <h1>목록보기</h1>
                <DataTable
                data={Contents}
                columns={columns}
                options={options}
                className="display"

                slots={{
                    1: (data, row) => (
                        <a href="#" onClick={(e) => {
                            e.preventDefault();
                            setSelectedId(row.id);
                            setPage('Edit');
                        }}>
                            {data}
                        </a>
                    
                    ),
                    4: (data, row) => (
            <button onClick={() => deleteContent(row.id)}>
                삭제
            </button>)
                }}
            />
         </section>
        </main>
        )}export default Select;