import { User } from '../models/user.model.js';

const createError = (message, statusCode) => {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
};

export const signUp = async (req, res) => {
    const user = await User.create(req.body);           // create מפעיל save, ולכן הסיסמה מוצפנת אוטומטית
    res.status(201).json({ message: "המשתמש נרשם בהצלחה", user });
};

export const signIn = async (req, res, next) => {
    const { email, password } = req.body;
    const user = await User.checkPassword(email, password); // תיקון: שימוש בפונקציה הסטטית במקום השוואה ישירה
    if (!user) {
        return next(createError('מייל או סיסמה שגויים', 401));
    }
    res.status(200).json({ message: "התחברות מוצלחת", user });
};

export const getAllUsers = async (req, res) => {
    const users = await User.find();
    res.status(200).json(users);
};

export const updateUser = async (req, res, next) => {
    // תיקון: findByIdAndUpdate לא מפעיל את pre('save'), ולכן סיסמה חדשה הייתה נשמרת בלי הצפנה.
    // במקומו: מוצאים, מעדכנים ושומרים עם save
    const user = await User.findById(req.params.id);
    if (!user) {
        return next(createError('משתמש לא נמצא', 404));
    }
    Object.assign(user, req.body);                       // מעתיק את השדות החדשים למשתמש
    await user.save();                                   // מפעיל בדיקות תקינות והצפנה (אם הסיסמה השתנתה)
    res.json({ message: "המשתמש עודכן בהצלחה", user });
};

export const deleteUser = async (req, res, next) => {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
        return next(createError('משתמש לא נמצא', 404));
    }
    res.json({ message: "המשתמש נמחק בהצלחה", user });
};