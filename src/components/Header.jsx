import {Link, Outlet} from "react-router-dom";
import {useContext, useEffect, useState} from "react";
import {ChangeThemeButton} from "./ChangeThemeButton.jsx";
export function Header () {



    return (
        <>
            <header>
                <nav style={{display: 'flex', justifyContent: 'space-between', padding: '50px 0'}}>
                    <Link to='projects'><button className={'blue'}>Все проекты</button></Link>
                    <ChangeThemeButton/>
                    <Link to='projects/add'><button className={'blue'}>Добавить проект</button></Link>
                </nav>
                <hr/>
            </header>
            <main>
                <Outlet/>
            </main>
        </>
    )
}