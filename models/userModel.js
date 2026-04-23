import { conexion } from "../conexion.js";

export async function newUser(req,res){
    try {
        const { nombre , correo, telefono , ciudad } = req.body;
        const query = `INSERT INTO tb_cliente(nombre,correo,telefono,ciudad) VALUES (?,?,?,?);`

        const resultado = await conexion.query(query, [nombre, correo, telefono, ciudad]);
        console.log("USUARIO REGISTRADO")
        res.status(201).json({
            message: "Nuevo usuario Registrado"
        })
        return resultado;
    } catch (error) {
        res.status(404).json({
            error: error.message
        })
    }
}

export async function getUser(req,res){


try {
    const leer = `SELECT * FROM tb_cliente`
    const [resultado] = await conexion.query(leer)
    console.log("LISTA DE USUARIOS")
    console.log("=================")
    console.log(resultado)
    res.json(resultado)
    res.status(200)
} catch (error) {
    res.status(404).json({
        error: error.message
    })
}

}
export async function updateUser(req,res){
    try {
        const { nombre} = req.body;
        const { id } = req.params;
        const query = `UPDATE tb_cliente SET nombre = ? WHERE id = ?`

        const resultado = await conexion.query(query, [nombre, id]);
        console.log("NOMBRE ACTUALIZADO")
        res.status(200).json({
            message: "USUARIO ACTUALIZADO"
        })
        return resultado;
    } catch (error) {
        res.status(404).json({
            error: error.message
        })
    }
}
