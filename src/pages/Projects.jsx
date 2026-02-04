import {useApi} from "../contexts/ApiProvider.jsx";

import {ProjectMini} from "../components/Project-mini.jsx";
import {Link} from "react-router-dom";
import {useState, useMemo} from "react";


export function Projects () {

    const {data, setData, DeleteData, BD_API} = useApi();

    const [search, setSearch] = useState('')
    const [select, setSelect] = useState('name')
    const handleDelete = (e) => {
        setData(prev => prev.filter(i => i.id !== e))
        DeleteData(`${BD_API}/${e}`)
    }

    const selectFiltered = useMemo(() => {
        if (select === 'name') {
            return [...data].sort((a,b) => a.name.localeCompare(b.name))
        }
        return [...data].sort((a,b) => new Date(a.date) - new Date(b.date))
    }, [select, data])

    const filteredProject = selectFiltered.filter( i => i.name.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()))

    return (
        <div>
            <h1 style={{margin: '50px 0 70px'}}>Проекты ( {filteredProject.length} )</h1>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '50px'}}>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={"Поиск"} style={{fontSize: "32px", paddingLeft: "30px"}}/>
                <select value={select} onChange={(e)=>setSelect(e.target.value)}>
                    <option value={'name'}>По названию</option>
                    <option value={'date'}>По дате</option>
                </select>
                <Link to='add'><button className={'blue'}>Добавить проект</button></Link>
            </div>
            <div className={'projects'}>
                {
                    filteredProject.length === 0 ? <div>Проектов нет</div> : (
                        filteredProject.map(i => (
                            <ProjectMini key={i.id} project={i} onDelete={handleDelete}/>
                        ))
                    )
                }
            </div>
        </div>
    )
}