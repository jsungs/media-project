import { useState } from 'react';
import '../src/main.css';
import api from '../src/api/axios'

function Insert({onBack}){
    const[title,setTitle]=useState('');
    const[category,setCategory]=useState('');
    const[description,setDescription]=useState('');
    const[error,setError]=useState('');
    const[saving,setSaving]=useState(false);

    async function Insert(e){
        e.preventDefault();
        if(!title.trim()||!category.trim()||!description.trim()){
            setError("모든 항목을 입력하세요")
            return;
        }
        const content ={
            title:title,
            category:category,
            description:description
        };

    try{
        setSaving(true);
        setError('');
        const response =await api.post('/mariadb/contents',content);
        alert(response.data.message);
        alert('저장성공'+response.data.message);
        onBack();
    }catch(error){
        console.error(error);
        setError('콘텐츠 등록에 실패했습니다');
    }finally{
        setSaving(false);
    }
}
    function resetForm(){
        setTitle('');
        setCategory('');
        setDescription('');
        setError('');
    }
    return (
        <section className='content-insert'>
            <h2>컨텐츠 등록</h2>
            {error&& <p className='form-message'>{error}</p>}
            <form onSubmit={Insert}>
                <div className = "form-group">
                    <label htmlFor='title'>제목</label>
                    <input id='title' placeholder="제목을 입력하세요"type='text' value={title} onChange={e=>setTitle(e.target.value) } required/>
                </div>    
                <div className = "form-group">
                    <label htmlFor='category'>카테고리</label>
                    <input id='category' type='text' value={category} onChange={e=>setCategory(e.target.value)} />
                </div>
                <div className = "form-group">
                    <label htmlFor='description'>내용</label>
                    <input id='description' type='text' value={description} onChange={e=>setDescription(e.target.value)} rows={6} />
                </div>
                <div className="form-button">
                    <button type="submit" disabled={saving}>
                        {saving ? '등록중 ...':"컨텐츠 등록"}
                    </button>
                    <button type="button" onClick={resetForm} disabled={saving}>
                        초기화
                    </button>
                    <button type='button' onClick={onBack} disabled={saving}>
                        목록으로 돌아가기

                    </button>
                </div>
            </form>
        </section>
    )
}
export default Insert;