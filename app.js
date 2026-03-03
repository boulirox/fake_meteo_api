const express = require('express');

const PORT = 80;
const app = express();

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

app.get("/api/meteo", function (req, res) {

    const data = {
        temperature: getRandom(18, 30),
        humidite: getRandom(30, 60),
        co2: getRandom(400, 2000),
        vent: getRandom(5, 60),
    };

    res.send(data);
});

app.listen(PORT, () => {
    console.log(`Serveur web : http://localhost`)
})