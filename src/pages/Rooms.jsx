import { getSocket } from "../services/socket";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Rooms() {

    const socket = getSocket();
    const navigate = useNavigate();

    function joinRoom(roomId) {

        if (!socket) return;

        socket.emit("join_room", {
            roomId
        });

        navigate(`/chat/${roomId}`);
    }

    useEffect(() => {

        if (!socket) return;

        const handleRoomUsers = (data) => {
            console.log("👥 online:", data);
        };

        socket.on("room_users", handleRoomUsers);

        // cleanup importante
        return () => {
            socket.off("room_users", handleRoomUsers);
        };

    }, [socket]);

    return (
        <div className="page-center">

            <h1>Salas disponíveis</h1>

            <div className="rooms-container">

                <div className="room-card">
                    <span>Geral</span>
                    <button onClick={() => joinRoom("1")}>
                        Entrar
                    </button>
                </div>

                <div className="room-card">
                    <span>Tecnologia</span>
                    <button onClick={() => joinRoom("2")}>
                        Entrar
                    </button>
                </div>

                <div className="room-card">
                    <span>Games</span>
                    <button onClick={() => joinRoom("3")}>
                        Entrar
                    </button>
                </div>

            </div>
        </div>
    );
}