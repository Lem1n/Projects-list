import {useState} from "react";

export function TodoItem ({task, onDelete, handleTask}) {



    return (
        <div className={"todo"}>
            <div className={`${task.complete ? "completed" : ''}`}>
                <button onClick={() => handleTask(task)} style={{borderRadius: '0px', fontSize: '24px', backgroundColor: 'transparent', padding: '0px',}}
                >{task.name}</button>
                <p
                    style={{fontSize: '24px', width: "90%", opacity: '.5'}}
                >{task.description}</p>
            </div>
            <button onClick={()=> onDelete(task)} className={"todo-del"}>Удалить</button>
        </div>
    )
}
