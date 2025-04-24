// tests/app.test.js

const request = require('supertest');
const http = require('http');
const requestHandler = require('../app');  // Import the app.js module that contains the request handler

// Create the HTTP server using the requestHandler from app.js
const server = http.createServer(requestHandler);

let appBoundaryTest = `AppController boundary test`;

describe('App Controller', () => {
    describe('boundary', () => {
        it(`${appBoundaryTest} should return "Hello World"`, async () => {
            const response = await request(server).get('/');  // Send GET request to the root route
            expect(response.text).toBe('Hello World');  // Expect the response to be "Hello World"
        });

        it(`${appBoundaryTest} should return 200 OK`, async () => {
            const response = await request(server).get('/');  // Send GET request to the root route
            expect(response.status).toBe(200);  // Expect the status code to be 200
        });

        it(`${appBoundaryTest} should return 404 for invalid routes`, async () => {
            const response = await request(server).get('/invalid-route');  // Send GET request to an invalid route
            expect(response.status).toBe(404);  // Expect the status code to be 404
            expect(response.text).toBe('Not Found');  // Expect the response text to be "Not Found"
        });
    });
});
