import {WebSocketServer} from "ws";
import jwt from "jsonwebtoken";
import {JWT_SECRET} from "@repo/backend-common/config"
import dotenv from "dotenv";

dotenv.config();
const wss = new WebSocketServer({port: 8080});

wss.on('connection',function connection(ws, request){

    const url = request.url;
    if(!url){
        return;
    }

    const queryParams = new URLSearchParams(url.split('?')[1]);
    const token = queryParams.get('token');

    //jwt verify
    const decoded = jwt.verify(token as string,JWT_SECRET as string);
    if(!decoded || !(decoded as jwt.JwtPayload).userId){
        ws.close();
        return;
    }

    ws.on('message', function message(data){
        ws.send('pong');
    });
});