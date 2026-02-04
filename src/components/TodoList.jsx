import {TodoItem} from "./TodoItem.jsx";
import {useEffect, useState} from "react";
import {TodoProgress} from "./TodoProgress.jsx";

export function TodoList({project, setProject}) {
    const {tasks} = project
    const [task, setTask] = useState([''])
    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')
    const [filter, setFilter] = useState("")

    const complete = tasks.length > 0 && tasks.filter(i => i.complete)

    const handleDelete = (e) => {
        setProject(prev => ({
            ...prev,
            tasks: prev.tasks.filter(i => i.id !== e.id)
        }))
    }
    const addTask = (obj) => {
        obj.preventDefault();
        const item = {
            id: Math.max(...tasks.map(i => i.id),0) + 1,
            complete: false,
            name: title,
            description: desc
        }
        setProject({...project, tasks: [...tasks, item]})
    }
    const handleTask = (i) => {
        setProject(prev => ({
            ...prev,
            tasks: prev.tasks.map(t => t.id === i.id ? {...t, complete: !i.complete} : t)
        }))
    }
    const filteredItems = tasks.length > 0 && tasks.filter(i => i.name.toLowerCase().includes(filter.toLowerCase()) || i.description.toLowerCase().includes(filter.toLowerCase()) )


    return (
        <div>
            <TodoProgress complete={complete} task={tasks}/>

            <div className={"project-edit_todo"}>
                <div>
                    <div>
                        <div style={{display: 'flex', gap: '30px', marginBottom: "30px"}}>
                            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={'Название задачи'} style={{paddingLeft: "35px", fontSize: '32px',width: "100%", height: "85px"}} type="text"/>
                            <button onClick={addTask} className={"blue"}>Добавить</button>
                        </div>
                        <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={'Описание задачи'} style={{paddingLeft: "35px", fontSize: '32px',width: "100%",height: '265px'}} type="text"/>
                    </div>

                    <div style={{display: 'flex', justifyContent: 'space-between', height: '80px', margin: '35px 0', alignItems: "center"}}>
                        <input value={filter} onChange={(e) =>setFilter(e.target.value)} placeholder={'Поиск'} style={{paddingLeft: "35px", fontSize: "32px", width: "405px", height: "100%",}}/>
                        <div style={{color: "limegreen"}}>Выполнено: {complete.length > 0 ? complete.length : 0}</div>
                    </div>
                </div>
                <div style={{display: 'flex', flexDirection: "column", gap: "35px"}}>
                    { filteredItems.length > 0 ? filteredItems.map(i => (
                        <TodoItem key={i.id} task={i} onDelete={handleDelete} handleTask={handleTask} />
                    )) : <div>Задач нет</div>}
                </div>
            </div>
        </div>
    )
}