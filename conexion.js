/*CREAR LA CONEXION*/
import mysql from "mysql2/promise"
export const conexion = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "clase10_2"
})

