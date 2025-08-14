import http from 'node:http';
import { jsonHandler } from './middleware/jsonHandler.js';
import { routeHandler } from './middleware/routeHandler.js';

async function listner(request, response) {
    await jsonHandler(request, response);

    routeHandler(request, response);
}

http.createServer(listner).listen(3333);