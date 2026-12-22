import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import './App.css';
import Account from './pages/account';
import CallLogs from './pages/callLogs';
import Knowledge from './pages/knowledge';
import Settings from './pages/settings';
import Dashboard from './pages/dashboard';
import Login from './pages/login';

function App() {
    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    useEffect(() => {
        const checkAuth = () => {
            fetch("http://localhost:3001/auth/check", {
                credentials: "include"
            })
            .then(res => res.json())
            .then(data => {
                if(data.success){
                    setAuthenticated(true);
                    setUser(data.user);
                }
                else{
                    setAuthenticated(false);
                    setUser(null);
                }
                setLoading(false);
            })
            .catch(err=>{
                console.log(err);
                setAuthenticated(false);
                setLoading(false);
            });
        };
        checkAuth();
        window.addEventListener("pageshow", checkAuth);
        return () => {
            window.removeEventListener("pageshow", checkAuth);
        };
    }, []);
    if(loading){
        return (
            <h2> Loading... </h2>
        );
    }
    return (
        <Routes>
            <Route path="/" element={authenticated ? <Navigate to="/dashboard"/> : <Login /> }/>
            <Route path="/dashboard" element={ authenticated? <Dashboard user={user}/> : <Navigate to="/"/>}/>
            <Route path="/dashboard/account" element={authenticated ? <Account user={user}/> : <Navigate to="/"/>}/>
            <Route path="/dashboard/callLogs" element={authenticated ? <CallLogs user={user}/> : <Navigate to="/"/>}/>
            <Route path="/dashboard/knowledge" element={authenticated ? <Knowledge user={user}/> : <Navigate to="/"/>}/>
            <Route path="/dashboard/settings" element={authenticated ? <Settings user={user}/> : <Navigate to="/"/>}/>
            <Route path="*" element={<Navigate to="/" />}/>
        </Routes>
    );
}
export default App;