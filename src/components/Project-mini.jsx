import {Link} from "react-router-dom";
import {useCallback, useState} from "react";
export function ProjectMini ({project, onDelete}) {
    const {tasks} = project
    const complete = tasks.filter(i => i.complete)

    const [isOpened, setIsOpened] = useState(false);

    const currentSum = ()=> {
        if (complete.length > 0) {
            let sum = 0
            sum = sum + (complete.length / tasks.length * 100 )
            return sum
        } return 0
    }

    const toggleMenu = useCallback(() => {
        setIsOpened(!isOpened)
    }, [isOpened])

    return (
        <div className={'project'}>
            <div className={`${isOpened ? 'opened' : ''}`} style={{position: 'absolute', right: '28px', top: '0'}}>
                <button className={'project-burger'} onClick={toggleMenu}></button>
                <div style={{position: 'relative'}}>
                    <div className={'project-popUp_block'}>
                        <Link className={'project-popUp'} style={{color: 'blue'}} to={`edit/${project.id}`}>Редактировать</Link>
                        <button className={'project-popUp'} style={{color: 'red'}} onClick={() => onDelete(project.id)}>Удалить</button>
                    </div>
                </div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%'}}>
                <div>
                    <Link to={`edit/${project.id}`}>{project.name}</Link>
                    <p className={'project-mini_text'}>{project.description}</p>
                </div>
                <div>
                    <div>
                        <div style={{display: 'flex', justifyContent: 'space-between', color: 'black', marginBottom: '15px', fontSize: '16px', opacity: ".5"}}>
                            <div>Прогресс: {currentSum()}%</div>
                        </div>
                        <div className={"progress"} style={{ height:'10px'}}>
                            <span style={{width: `${currentSum()}%`, height:'10px'}}></span>
                        </div>
                    </div>
                    <div style={{textAlign: 'right', fontSize: '16px', opacity: ".5"}}>{project.date}</div>
                </div>
            </div>
        </div>
    )
}