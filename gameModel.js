const mongoose = require("mongoose");

let gameSchema = mongoose.Schema({

    nombre: String,
    Marca: String,
    Modelo: String,
    color: String,
    potencia: Number,
    tipo: String,
    inalambrico: Array

},
{
    collection: 'auriculares'
});

let cascos = mongoose.model('auriculares', gameSchema);

module.exports = cascos;

// función GET
module.exports.get = async function (limit) {
    return await cascos.find().limit(limit);
};