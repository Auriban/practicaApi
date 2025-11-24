const mongoose = require('mongoose');

const uri = process.env.DB_URI;

const connection = async () => {

    try {
        const response = await mongoose.connect(process.env.DB_URI)
        console.log("Conectado a la BBDD de Mongo")
        

    } catch (error) {
        console.log(error)

        throw {
            ok: false,
            msg: "Error al conectar con la BBDD"
        }
    }
}

module.exports = {connection};