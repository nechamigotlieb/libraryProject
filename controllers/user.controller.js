// תיקון: require הוחלף ב-import
import users from '../data/users.js';

// חדש: פונקציית עזר ליצירת שגיאה עם סטטוס
const createError = (message, statusCode) => {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
};

export const signUp = (req, res, next) => {
    // חדש: בדיקה ששם המשתמש לא תפוס
    if (users.some(u => u.username === req.body.username)) {
        return next(createError('שם המשתמש כבר קיים', 409));
    }
    // חדש: יצירת מזהה ייחודי ומערך ספרים ריק
    const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
    const newUser = { id, ...req.body, borrowedBooks: [] };
    users.push(newUser);
    res.status(201).json({ message: "המשתמש נרשם בהצלחה", user: newUser });
};

export const signIn = (req, res, next) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        // תיקון: השגיאה נשלחת ל-middleware השגיאות דרך next
        return next(createError('שם משתמש או סיסמה שגויים', 401));
    }
    res.status(200).json({ message: "התחברות מוצלחת", user });
};

export const getAllUsers = (req, res) => {
    res.status(200).json(users);
};

// חדש: עדכון משתמש
export const updateUser = (req, res, next) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    if (!user) {
        return next(createError('משתמש לא נמצא', 404));
    }
    Object.assign(user, req.body);
    res.json({ message: "המשתמש עודכן בהצלחה", user });
};

// חדש: מחיקת משתמש
export const deleteUser = (req, res, next) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return next(createError('משתמש לא נמצא', 404));
    }
    const [deleted] = users.splice(index, 1);
    res.json({ message: "המשתמש נמחק בהצלחה", user: deleted });
};
