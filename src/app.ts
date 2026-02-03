import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';

import {env} from './config/env';
import routes from './routes';
import { errorMiddleware } from './middlewares/error.middleware';

const app: Application = express();

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/api/v1', routes)

app.use(errorMiddleware)

export default app;