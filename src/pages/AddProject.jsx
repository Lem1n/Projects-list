
import {useApi} from "../contexts/ApiProvider.jsx";
import {ProjectInfo} from "../components/ProjectInfo.jsx";
import {TodoList} from "../components/TodoList.jsx";
import {useState} from "react";
import {useNavigate} from "react-router-dom";

export function AddProject () {

    const {data, PostData, BD_API} = useApi();

    const [Project, setProject] = useState({
        id: `${Math.max(...data.map(i => parseInt(i.id)),0)+1}`,
        date: new Date,
        tasks: [
            {
                id: 1,
                name: 'Жду от тебя задачу',
                description: 'ЖдУ',
                complete: false
            }
        ],
    })
    const onAdd = () => {
        PostData(BD_API, Project)
        const navigate = useNavigate()
        navigate(`/projects/edit/${Math.max(...data.map(i => i.id))}`);
    }
    return (
        <div>
            <h1>Добавить проект</h1>
            <form onSubmit={onAdd} className={"project-edit"}>
                <ProjectInfo project={Project}  setProject={setProject}/>
                <TodoList project={Project} setProject={setProject}/>
                <button type={"submit"} className={"blue"}>Добавить</button>
            </form>
        </div>
    )
}