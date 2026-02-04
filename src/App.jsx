import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Projects} from "./pages/Projects.jsx";
import {EditProject} from "./pages/EditProject.jsx";
import {AddProject} from "./pages/AddProject.jsx";
import {Header} from "./components/Header.jsx";
import {ApiProvider} from "./contexts/ApiProvider.jsx";

function App() {

    return(
        <ApiProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Header/>}>
                        <Route path='projects' element={<Projects/>}/>
                        <Route path='projects/add' element={<AddProject/>}/>
                        <Route path='projects/edit/:id' element={<EditProject/>}/>
                    </Route>
                </Routes>
            </BrowserRouter>
        </ApiProvider>
    )
}

export default App;
