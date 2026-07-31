import http from 'node:http';

const users = [
    {
        name: 'Célio Fialho',
        age: 62,
        status: true
    },

    {
        name: 'Ceiça',
        age: 50,
        status: true
    },
    {
        name: 'Charlie',
        age: 30,
        status: true
    }
];

http.createServer((request, response) => {
    if (request.url === '/users') {
        response.setHeader('Access-Control-Allow-Origin', '*');
        response.writeHead(200, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify(users));
    } else {
        response.writeHead(404, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify({ message: 'página não encontrada.' }));
    }
}).listen(3000);

