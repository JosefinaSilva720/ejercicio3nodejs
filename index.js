const http = require('http');
const fs = require('fs');
const url = require('url');

const PORT = 3000;

// Leemos el diccionario al iniciar el servidor (una palabra por línea)
const words = fs.readFileSync('diccionario.txt', 'utf8')
    .split('\n')
    .map(w => w.trim())
    .filter(Boolean); // elimina líneas vacías

const server = http.createServer((req, res) => {
    // Parseamos la URL para obtener el parámetro "x"
    const query = url.parse(req.url, true).query;
    const numWords = parseInt(query.x) || 3; // valor por defecto 3

    // Seleccionamos palabras aleatorias
    const selected = [];
    for (let i = 0; i < numWords; i++) {
        const randomIndex = Math.floor(Math.random() * words.length);
        selected.push(words[randomIndex]);
    }

    const password = selected.join('-');

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<h1>Contraseña generada:</h1><p>${password}</p>`);
});

server.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

