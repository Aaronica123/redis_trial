import express from "express";
import fetch from "./url/fetch.js";
import create from "./url/create.js";
const app=express();

app.use(express.json());
app.post("/create",create);
app.get("/fetch",fetch);
export default app;
