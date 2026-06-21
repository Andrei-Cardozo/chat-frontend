import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSocket } from "../services/socket";
import { api } from "../services/api";

export default function Chat() {

    const { roomId } = useParams();
    const socket = getSocket();

    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");

    useEffect(() => {

        if (!socket || !roomId) return;

        socket.emit("join_room", { roomId });

        async function loadMessages() {
            const res = await api.get(`/messages/${roomId}`);
            setMessages(res.data.data);
        }

        loadMessages();

        const handleMessage = (msg) => {
            console.log("CHEGOU MENSAGEM:", msg);

            setMessages((prev) => [...prev, msg]);
        };

        socket.on("new_message", handleMessage);

        return () => {
            socket.off("new_message", handleMessage);
        };

    }, [socket, roomId]);

    function send() {
        if (!text.trim()) return;

        socket.emit("send_message", {
            roomId,
            content: text
        });

        setText("");
    }

    return (
        <div className="chat-container">

            <div className="messages">
                {messages.map((m) => (
                    <div
                        key={m.id}
                        className="message other"
                    >
                        <b>{m.username}</b>: {m.content}
                    </div>
                ))}
            </div>

            <div className="chat-input">
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button onClick={send}>Enviar</button>
            </div>

        </div>
    );
}