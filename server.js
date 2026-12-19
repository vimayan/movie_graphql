import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { graphql } from "graphql";
import { makeExecutableSchema } from "@graphql-tools/schema";

import typeDefs from "./schemas/index.js";
import resolvers from "./resolvers/index.js";
import models from "./models/index.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// Build GraphQL Schema
const schema = makeExecutableSchema({
    typeDefs,
    resolvers
});

// Health check route
app.get("/", (req, res) => {
    res.send("Server is running");
});

// GraphQL endpoint (graphql() handles parse, validate, and execute automatically)
app.post("/graphql", async (req, res) => {
    try {

        const result = await graphql({
            schema,
            source: req.body.query,
            variableValues: req.body.variables,
            operationName: req.body.operationName,
            contextValue: {
                req,
                models
            }
        });

        res.json(result);
    } catch (error) {
        res.status(400).json({
            errors: [{ message: error.message }]
        });
    }
});

// Start server
const PORT = process.env.PORT || 1500;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export default app;
