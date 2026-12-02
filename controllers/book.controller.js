import fs from 'fs';
// תיקון: require הוחלף ב-import, עם סיומת .js
import books from '../data/books.js';
import users from '../data/users.js';

// חדש: פונקציית עזר ליצירת שגיאה עם סטטוס
const createError = (message, statusCode) => {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
};

export const getAllBooks = (req, res) => {
    // הגדרת פרמטרים שאינם חובה והגדרת ערכי ברירת מחדל
    let { page = 1, limit = 10, name = "" } = req.query;

    // תיקון: אם נשלח ערך לא מספרי - חוזרים לברירת המחדל (במקום NaN)
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;

    // אפשרות לחפש לפי שם ספר
    let filteredBooks = books;
    if (name) {
        filteredBooks = filteredBooks.filter(book => book.name.includes(name));
    }

    // אפשרות הגבלה של כמות לדף (pagination)
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedBooks = filteredBooks.slice(startIndex, endIndex);

    res.status(200).json(paginatedBooks);
};

export const getBookByCode = (req, res, next) => {
    const code = parseInt(req.params.code);
    const book = books.find(b => b.code === code);

    if (!book) {
        return next(createError('הספר לא נמצא', 404));
    }

    res.json(book);
};

// חדש: הוספת ספר
export const addBook = (req, res, next) => {
    const { code } = req.body;
    if (books.some(b => b.code === code)) {
        return next(createError('ספר עם קוד זה כבר קיים', 409));
    }
    const newBook = { ...req.body };
    books.push(newBook);
    res.status(201).json({ message: "הספר נוסף בהצלחה", book: newBook });
};

// חדש: עדכון ספר
export const updateBook = (req, res, next) => {
    const code = parseInt(req.params.code);
    const book = books.find(b => b.code === code);
    if (!book) {
        return next(createError('הספר לא נמצא', 404));
    }
    Object.assign(book, req.body);
    res.json({ message: "הספר עודכן בהצלחה", book });
};

// חדש: מחיקת ספר
export const deleteBook = (req, res, next) => {
    const code = parseInt(req.params.code);
    const index = books.findIndex(b => b.code === code);
    if (index === -1) {
        return next(createError('הספר לא נמצא', 404));
    }
    const [deleted] = books.splice(index, 1);
    res.json({ message: "הספר נמחק בהצלחה", book: deleted });
};

export const borrowBook = (req, res, next) => {
    const { userId, bookCode } = req.body;
    const user = users.find(u => u.id === userId);

    // תיקון: שגיאות נשלחות ל-middleware השגיאות דרך next במקום res.status
    if (!user) {
        return next(createError('משתמש לא נמצא', 404));
    }
    // חדש: בדיקה שהספר קיים
    const book = books.find(b => b.code === bookCode);
    if (!book) {
        return next(createError('הספר לא נמצא', 404));
    }
    // חדש: מניעת השאלה כפולה
    if (user.borrowedBooks.includes(bookCode)) {
        return next(createError('הספר כבר מושאל למשתמש זה', 409));
    }

    user.borrowedBooks.push(bookCode); // עדכון המשתמש המתאים
    res.status(200).json({ message: "הספר הושאל בהצלחה", user });
};

export const returnBook = (req, res, next) => {
    const { userId, bookCode } = req.body;
    const user = users.find(u => u.id === userId);

    // תיקון: שגיאות נשלחות ל-middleware השגיאות דרך next
    if (!user) {
        return next(createError('משתמש לא נמצא', 404));
    }
    // חדש: בדיקה שהספר באמת מושאל למשתמש
    if (!user.borrowedBooks.includes(bookCode)) {
        return next(createError('הספר אינו מושאל למשתמש זה', 400));
    }222

    user.borrowedBooks = user.borrowedBooks.filter(code => code !== bookCode); // עדכון המשתמש המתאים
    res.status(200).json({ message: "הספר הוחזר בהצלחה", user });
};

// חדש: העלאת תמונה לספר (סעיף 18)
export const uploadImage = (req, res, next) => {
    const code = parseInt(req.params.code);
    const book = books.find(b => b.code === code);

    if (!book) {
        // אם הספר לא קיים - מוחקים את הקובץ שכבר נשמר
        if (req.file) fs.unlink(req.file.path, () => {});
        return next(createError('הספר לא נמצא', 404));
    }
    if (!req.file) {
        return next(createError('לא נשלח קובץ', 400));
    }

    book.image = req.file.filename;
    res.json({ message: "התמונה הועלתה בהצלחה", book });
};


