let router = require('express').Router();

router.get('/', function(req, res){
    res.json({
        status: "API funcionando",
        message: "Bienvenido a Almi"
    });
});

let gameController = require('./gameController');

router.route('/auriculares')
    .get(gameController.index)
    .post(gameController.new);



router.route("/auriculares/:auriculares_Marca")
    .get(gameController.view)
    .put(gameController.update)
    .delete(gameController.delete);

module.exports = router;