import {useEffect, useState} from 'react'
import api from './api/axios'
import Select from '../crud/Select'
import Insert from '../crud/Insert'
function App(){
    const [page, setPage]=useState('save');
    const [contents, setContents]=useState('');
    const [error, setError] = useState('');
    

      return (

        <main>
            <h1>React</h1>
            <h1>{error}</h1>
            <nav>
                    <button onClick={()=>setPage("home")}>처음으로</button>
                    <button onClick={()=>setPage("list")}>목록보기</button>
                    <button onClick={()=>setPage("save")}>저장하기</button>
            </nav>
            <section>
                
                {page=='home'&&("홈")}
                {page=='list'&&<Select/>}
                {page === 'save' && <Insert onBack={() => setPage('list')} />}

            </section>
                
            
        </main>  
    )
}
export default App;