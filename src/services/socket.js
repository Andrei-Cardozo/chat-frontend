import { io } from "socket.io-client";

let socket;

export function connectSocket(token) {

    socket = io("http://localhost:3000", {
        auth: {
            token
        }
    });

    return socket;
}

export function getSocket() {
    return socket;
}