import Usuario from "../models/Usuario.js";

export const get = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll();
        res.status(200).json({
            message: "informacion de usuarios obtenida con exito",
            datos: usuarios
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const post = async (req, res) => {
    try {
        const nombre = await Usuario.create(req.body);
        res.status(201).json(nombre);
    } catch ({ err }) {
        res.status(401).json({ err: err.message });
    }
}

export const delt = async (req, res) => {

    try {
        const { id } = req.params; // Traigo el id por parametro
        const usuario = await Usuario.findByPk(id); // Busca el usuario por su id
        await usuario.destroy(); // Aqui elimina el usuario
        res.json({ mensaje: "Usuario eliminado" });
    } catch ({ err }) {
        res.status(401).json({ err: err.message });
    }
}

export const update = async (req, res) => {
    try {
        const { id } = req.params; // Traigo el id por parametro
        const { nombre } = req.body; // Traigo el nuevo nombre por bodys
        const usuario = await Usuario.findByPk(id);
        usuario.nombre = nombre; // Aqui hace la modificacion
        await usuario.save(); // Aqui guarda los cambios en la base de datos
        res.json(usuario);
    }
    catch ({ err }) {
        res.status(401).json({ err: err.message });
    }
}