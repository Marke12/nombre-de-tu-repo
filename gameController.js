let auriculares = require('./gameModel');

// GET
exports.index = async function (req, res) {

    try {

        const auricular = await auriculares.get();

        res.json({
            status: "success",
            message: "Auriculares obtenidos correctamente",
            data: auricular
        });

    } catch (err) {

        res.json({
            status: "error",
            message: err.message
        });

    }
};

// POST
exports.new = async function (req, res) {

    try {

        const auricular = new auriculares({

            nombre: req.body.nombre,
            Marca: req.body.Marca,
            Modelo: req.body.Modelo,
            color: req.body.color,
            potencia: req.body.potencia,
            tipo: req.body.tipo,
            inalambrico: req.body.inalambrico

        });

        const savedAuricular = await auricular.save();

        res.json({
            message: "Auricular creado correctamente",
            data: savedAuricular
        });

    } catch (err) {

        res.status(500).json({
            message: "Error al crear auricular",
            error: err.message
        });

    }
}
exports.view = async function (req, res) {
    try {
        // Asegúrate de que el parámetro sea 'nombre' si lo cambiaste en las rutas
        const auricular = await auriculares.findOne({ nombre: req.params.nombre });
        
        if (!auricular) {
            return res.status(404).json({
                status: "error",
                message: "Auricular not found"
            });
        }

        res.json({
            message: "Auricular Details",
            data: auricular
        });
    } catch (err) { // <--- Cambiado a 'err'
        res.status(500).json({
            status: "error",
            message: "Error fetching details",
            error: err.message 
        });
    }
}


// UPDATE
exports.update = async function (req, res) {
    try {
        // 1. Usamos findOne para buscar por un campo de texto (nombre)
        const auricular = await auriculares.findOne({ Marca: req.params.auriculares_Marca });

        if (!auricular) {
            return res.status(404).json({
                status: "error",
                message: "Auricular not found"
            });
        }

        // 2. Actualizamos los campos (asegúrate que req.body traiga los datos)
        auricular.nombre = req.body.nombre || auricular.nombre;
        auricular.Marca = req.body.Marca || auricular.Marca;
        auricular.Modelo = req.body.Modelo || auricular.Modelo;
        auricular.color = req.body.color || auricular.color;
        auricular.potencia = req.body.potencia || auricular.potencia;
        auricular.tipo = req.body.tipo || auricular.tipo;
        auricular.inalambrico = req.body.inalambrico || auricular.inalambrico;

        // 3. Guardamos el objeto 'auricular', no 'game'
        const auricularActualizado = await auricular.save();
        
        res.json({
            message: "Auricular updated",
            data: auricularActualizado
        });
    } catch (err) {
        return res.status(500).json({
            message: "Error updating auricular",
            error: err.message
        });
    }
};

// DELETE
exports.delete = async function (req, res) { 
    try {
        
        const auricular = await auriculares.findOneAndDelete({ Marca: req.params.auriculares_Marca });

        if (!auricular) { 
            return res.status(404).json({
                status: "Error",
                message: "Auricular no encontrado con esa marca"
            });
        }

        res.json({
            message: "Auricular eliminado correctamente",
            data: auricular
        });
    } catch (err) {
        return res.status(500).json({
            message: "Error al borrar el auricular",
            error: err.message
        });
    }
};