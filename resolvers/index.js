import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mergeResolvers } from '@graphql-tools/merge';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const files = fs
    .readdirSync(__dirname)
    .filter((file) => file.endsWith('.resolver.js'));

const resolverModules = [];
for (const file of files) {
    const fileUrl = pathToFileURL(path.join(__dirname, file)).href;
    const mod = await import(fileUrl);
    if (mod.default) {
        resolverModules.push(mod.default);
    }
}

const rootResolvers = {
    Query: {
        health: () => 'GraphQL server is running',
    },
    Mutation: {
        ping: () => 'pong',
    },
};

const resolvers = mergeResolvers([rootResolvers, ...resolverModules]);

export default resolvers;