
export function Skeleton () {
    const count = 9
    return (
        <div className={'projects'}>
            {Array.from({length: count}).map((_, i)=>(
                <div
                key={i}
                className={"project"}
                style={{
                    animation: 'pulse 1.5s infinite'
                }}
                />
            ))}
        </div>
    )
}