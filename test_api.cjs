const http = require('http');

const endpoints = [
    '/api/whatsapp/status',
    '/api/whatsapp/qr',
    '/api/whatsapp/groups',
    '/api/whatsapp/chats',
    '/api/contacts'
];

endpoints.forEach(path => {
    http.get({
        hostname: 'localhost',
        port: 3001,
        path: path
    }, (res) => {
        console.log(`${path}: ${res.statusCode}`);
    }).on('error', (err) => {
        console.error(`${path}: Error ${err.message}`);
    });
});
