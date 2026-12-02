import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
    destination: 'public',
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${req.params.id}-${Date.now()}${ext}`); // תיקון: id במקום code
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        return cb(null, true);
    }
    const err = new Error('ניתן להעלות קבצי תמונה בלבד');
    err.statusCode = 400;
    cb(err);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 1024 * 1024 } });

export const uploadBookImage = (req, res, next) => {
    upload.single('image')(req, res, (err) => {
        if (err) {
            if (err instanceof multer.MulterError) {
                err.statusCode = 400;
                if (err.code === 'LIMIT_FILE_SIZE') {
                    err.message = 'גודל הקובץ מוגבל ל-1MB';
                }
            }
            return next(err);
        }
        next();
    });
};