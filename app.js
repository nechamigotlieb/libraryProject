import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import indexRoutes from './routes/index.route.js';
import { addCurrentDate } from './middlewares/currentDate.middleware.js';
import { logGetRequest } from './middlewares/getLog.middleware.js';
import { notFoundHandler } from './middlewares/notFound.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use(limiter);

app.use(express.json());
app.use(addCurrentDate);
app.use(logGetRequest);

// ניתובים ראשיים
app.use('/api', indexRoutes);

// טיפול בנתיב שלא קיים (404) - אחרי כל הניתובים
app.use(notFoundHandler);

// טיפול כללי בשגיאות - תמיד אחרון בשרשרת
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`השרת רץ בפורט ${PORT}`);
});