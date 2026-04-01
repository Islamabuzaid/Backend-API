import express from "express";

const app = express(); //create an express application

app.use(express.json());

// routes import

import userRouter from './routes/userroutes.js';
import postRouter from './routes/postroutes.js';

// routes declaration
app.use("/api/v1/users", userRouter);
app.use("/api/v1/posts", postRouter);

//example route: http://localhost:4000/api/v1/users/register


export default app;