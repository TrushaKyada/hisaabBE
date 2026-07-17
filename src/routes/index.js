import express from 'express';
import { globSync } from 'glob';
import path from 'path';
const router = express.Router();
// Find all route files in the specified directory
const routes = globSync('src/routes/**/index.js', {
    ignore: 'src/routes/*.js'
});
for (const route of routes) {
    const route_module = await import(route.replace(path.join('src', 'routes'), './'));
    router.use('/', route_module.default);
}
export default router;
