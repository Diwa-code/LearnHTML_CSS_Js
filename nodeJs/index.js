const http = require('http');
const host = '127.0.0.1'
const port = 3002

// request adalah = data masuk dari luar
// response adalah = data keluar dari sistem

const server = http.createServer(function(request, response) {
    const 
response.statusCode = 200
response.end('ini adalah response node js test status');
});

server.listen(port, host, '', function(){
    console.log(`server menyala di ${host}:${port}`);
});


