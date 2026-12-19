import path from 'node:path';
import { loadFilesSync } from '@graphql-tools/load-files';
import { mergeTypeDefs } from '@graphql-tools/merge';
import { fileURLToPath } from 'node:url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Finds every *.graphql and *.resolvers.js under src/modules
const schemas = loadFilesSync(path.join(__dirname, './*.graphql'));

const typeDefs = mergeTypeDefs(schemas);

export default typeDefs;