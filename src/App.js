import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Rooms from "./pages/Rooms";
import Chat from "./pages/Chat";

function App() {

    const token = localStorage.getItem("token");

    return (
        <Routes>

            {/* LOGIN */}
            <Route
                path="/login"
                element={<Login />}
            />

            {/* ROOMS */}
            <Route
                path="/rooms"
                element={token ? <Rooms /> : <Navigate to="/login" />}
            />

            {/* CHAT */}
            <Route
                path="/chat/:roomId"
                element={token ? <Chat /> : <Navigate to="/login" />}
            />

            {/* fallback */}
            <Route
                path="*"
                element={<Navigate to="/login" />}
            />

        </Routes>
    );
}

export default App;