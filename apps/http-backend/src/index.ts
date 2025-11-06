import express from "express";
import jwt from "jsonwebtoken";
import { authMiddleware } from "./middleware/authMiddleware";
import {CreateUserSchema} from "@repo/common/types";

const app = express();

app.post("/signup", (req,res)=>{
    const parsed = CreateUserSchema.safeParse(req.body);
    if(!parsed.success){
        return res.json(400).json({message: "Incorrect input"});
    }
})

app.post("/signin", (req,res)=>{
    
})

app.post("/room", authMiddleware ,(req,res)=>{

})

app.listen(3000);