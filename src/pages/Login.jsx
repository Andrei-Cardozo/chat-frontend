import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { connectSocket } from "../services/socket";

export default function Login() {

    const [username, setUsername] = useState("");
    const navigate = useNavigate();

    async function handleLogin() {

        const res = await api.post("/auth/login", {
            username
        });

        const token = res.data.data.token;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(res.data.data.user));

        connectSocket(token);

        // redireciona para rooms
        navigate("/rooms");
    }

    return (
        <div className="page-center">
            <h1>Login</h1>

            <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
            />

            <button onClick={handleLogin}>
                Entrar
            </button>
        </div>
    );
}