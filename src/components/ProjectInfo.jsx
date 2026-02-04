import {useState} from "react";

export function ProjectInfo ({project, setProject}) {

    const [name, setName] = useState(project.name);
    const [desc, setDesc] = useState(project.description)

    const handleName = (v) => {
        setName(v)
        setProject({...project, name: v})
    }
    const handleDesc = (v) => {
        setDesc(v)
        setProject({...project, description: v})
    }


    return (
        <div style={{display: "flex", flexDirection: 'column'}}>
            <input type={"text"} value={name} onChange={(e)=>handleName(e.target.value)} className={'project-edit_info'}/>
            <textarea value={desc} onChange={(e)=>handleDesc(e.target.value)} className={'project-edit_info'} style={{height: "505px"}}/>
        </div>
    )
}