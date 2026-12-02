import 'dotenv/config';                          // תיקון: טעינת .env בשורה הראשונה
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { connectDB } from './config/db.js';      // חדש: פונקציית ההתחברות למסד
import indexRoutes from './routes/index.route.js';
import { addCurrentDate } from './middlewares/currentDate.middleware.js';
import { logGetRequest } from './middlewares/getLog.middleware.js';
import { notFoundHandler } from './middlewares/notFound.middleware.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(morgan('dev'));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use(limiter);

app.use(express.json());
app.use(express.static('public'));
app.use(addCurrentDate);
app.use(logGetRequest);

app.use('/api', indexRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

await connectDB();                               // חדש: קודם מתחברים למסד, ורק אחר כך השרת מתחיל להאזין

app.listen(PORT, () => {
    console.log(`השרת רץ בפורט ${PORT}`);
});