let express = require('express');
let bodyParser = require('body-parser');
let mongoose = require('mongoose');

let app = express();

app.use(bodyParser.urlencoded({
    extended: true
}));

app.use(bodyParser.json());

let apiRoutes = require("./api-routes");

app.use('/api', apiRoutes);

// conexión MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/electronicalmi');

let db = mongoose.connection;

db.once('open', function () {
    console.log("Wazaaaaaa");
});

var port = 8080;

app.get('/', (req, res) => {
    res.send('La maqina mas dura');
});

app.listen(port, function () {
    console.log('Puerto ' + port);
});