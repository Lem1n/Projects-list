import {useParams} from "react-router-dom";
import {useApi} from "../contexts/ApiProvider.jsx";
import {ProjectInfo} from "../components/ProjectInfo.jsx";
import {TodoList} from "../components/TodoList.jsx";
import {useState} from "react";

export function EditProject () {
    const {id} = useParams();

    const {data, PutData, BD_API} = useApi();

    const project = data[id - 1];

    const [Project, setProject] = useState(project)
    const handleEdit = () => {
        PutData(`${BD_API}/${id}`, Project)
    };
    return (
        <div>
            <h1>Редактирование проекта: {Project.name}</h1>
            <div className={"project-edit"}>
                <ProjectInfo project={Project}  setProject={setProject}/>
                <TodoList project={Project} setProject={setProject}/>
                <button onClick={handleEdit} className={"blue"} style={{marginTop: '30px'}}>Сохранить</button>
            </div>
        </div>
    )
}