const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "To-Do API",
      version: "1.0.0",
      description: "A simple To-Do List API using Express and MongoDB",
    },
    servers: [
      {
        url: "http://localhost:9000",
      },
    ],
  },
  apis: ["./routes/*.js"], // 👈 scans route files for annotations
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
