const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/User');
const Subject = require('../models/Subject');
const { registerValidation } = require('../validations/userValidation');

router.get('/register', (req, res) => {
    res.render('auth/register', { error: null });
});

router.post('/register', async (req, res) => {
    const { error } = registerValidation(req.body);
    if (error) {
        return res.render('auth/register', { error: error.details[0].message });
    }

    try {
        const existingUser = await User.findOne({ username: req.body.username });
        if (existingUser) {
            return res.render('auth/register', { error: 'Username already exists' });
        }

        const newUser = new User({
            username: req.body.username,
            password: req.body.password,
            favSubject: req.body.favSubject,
            age: req.body.age,
            collegeYear: req.body.collegeYear
        });

        await newUser.save();

        // Add the favorite subject to Subject collection if it doesn't exist
        const existingSubject = await Subject.findOne({ subjectName: req.body.favSubject });
        if (!existingSubject) {
            const newSubject = new Subject({
                subjectName: req.body.favSubject,
                price: 0,
                teacherName: 'TBD',
                units: 1
            });
            await newSubject.save();
        }

        res.redirect('/login');
    } catch (err) {
        console.error(err);
        res.render('auth/register', { error: 'Error registering user' });
    }
});

router.get('/login', (req, res) => {
    res.render('auth/login', { error: null });
});

router.post('/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) { return next(err); }
        if (!user) { return res.render('auth/login', { error: 'Invalid username or password' }); }
        req.logIn(user, (err) => {
            if (err) { return next(err); }
            return res.redirect('/subject');
        });
    })(req, res, next);
});

router.get('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        res.redirect('/login');
    });
});

module.exports = router;
