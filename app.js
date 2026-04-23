import express from "express";
import { getUser, newUser, updateUser } from "./models/userModel.js"
const app = express();

const PORT = 1234;
app.use(express.json());
app.get("/user", getUser)
app.post("/newuser", newUser)
app.put("/updateUser/:id", updateUser)

app.listen(PORT, ()=>{
    console.log(`SERVIDOR ACRIVO EN http://localhost:${PORT}`)
})




