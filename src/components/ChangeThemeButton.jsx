import {useCallback, useEffect, useState} from "react";

export function ChangeThemeButton () {

    const [theme, setTheme] = useState('D')
    const [switchTheme, setSwitchTheme] = useState('L')

    const handleTheme = useCallback(() => {
       setSwitchTheme(prev => prev === 'L' ? 'D' : 'L')
       setTheme(prev => prev === 'D' ? 'L' : 'D')
    }, []);

    useEffect(()=>{
        document.body.setAttribute('data-theme', theme)
    }, [theme])

    return (
        <button className={"theme"} onClick={() => handleTheme()}>{switchTheme}</button>
    )
}