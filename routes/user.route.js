import { Router } from 'express';
// תיקון: require הוחלף ב-import, ונמחקה השורה const express = require('express')
import { signUp, signIn, getAllUsers, updateUser, deleteUser } from '../controllers/user.controller.js';
// חדש: middleware לבדיקת תקינות
import { validate } from '../middlewares/validate.middleware.js';
import { signUpSchema, signInSchema, updateUserSchema } from '../validations/user.validation.js';

const router = Router();

router.post('/sign-up', validate(signUpSchema), signUp);    // תיקון: נוספה בדיקת תקינות
router.post('/sign-in', validate(signInSchema), signIn);    // תיקון: נוספה בדיקת תקינות
router.get('/', getAllUsers);
router.put('/:id', validate(updateUserSchema), updateUser); // חדש: עדכון משתמש + בדיקת תקינות
router.delete('/:id', deleteUser);                          // חדש: מחיקת משתמש

// תיקון: נמחקה השורה module.exports
export default router;