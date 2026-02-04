import {createContext, useEffect, useState, useContext} from "react";
import {Skeleton} from "../components/Skeleton.jsx";
import axios from "axios";

const BD_API = "http://localhost:3000/projects";

const ApiContext = createContext();
export function ApiProvider ({children}) {

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchData = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(BD_API)
            if (!response.ok) throw new Error('Ошибка загрузки');
            const result = await response.json();
            setData(result);
        } catch (err) {
            if (axios.isAxiosError(Error)) {
                console.log(Error.response?.data.errorText, 'error')
            } else if ( err instanceof Error){
                setError(err.message)
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [BD_API]);

    if (isLoading) return (<Skeleton/>)
    if (error) return (console.log(error))

    const PutData = async(url, data) => {
        try {
            const res = await axios.put(url, data)
            location.reload()
        } catch (err){alert(err)}

    }
    const PostData = async(url, data) => {
        try {
            const res = await axios.post(url, data)
            location.reload()
        } catch (err) {alert(err)}
    }
    const DeleteData = async(url) => {
        try {
            const res = await axios.delete(url)
        } catch (err){alert(err)}
    }

    return (
        <ApiContext.Provider value={{data, setData, error, isLoading, BD_API, DeleteData, PostData, PutData}}>{children}</ApiContext.Provider>
    )
}
export const useApi = () => {
    const context = useContext(ApiContext);
    if (!context) throw new Error('useApi должен использоваться внутри ApiProvider');
    return context;
};