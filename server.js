import { resolve } from "path"
import express from "express"
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express()

app.use('/',
    express.static(
        resolve(__dirname, "./dist")
    )
)

app.listen(process.env.PORT || 3000, (err) => err ? console.log(err) : console.log("server started"))   