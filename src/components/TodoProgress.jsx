
export function TodoProgress ({complete, task}) {
    const currentSum = ()=> {
        if (task.length > 0 ) {
            let sum = 0
            sum = sum + (complete.length / task.length * 100 )
            return sum
        } else return 0

    }
    return (
        <div>
            <div style={{display: 'flex', justifyContent: 'space-between', color: 'black', marginBottom: '15px'}}>
                <div>Прогресс выполненых задач: {currentSum()}%</div>
                <div>Задачи ( {task.length > 0 ? task.length : 0} )</div>
            </div>
            <div className={"progress"} >
                <span style={{width: `${currentSum()}%`}}></span>
            </div>
        </div>
    )
}