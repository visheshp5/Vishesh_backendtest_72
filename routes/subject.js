const express = require('express');
const router = express.Router();
const Subject = require('../models/Subject');
const { subjectUpdateValidation, subjectCreateValidation } = require('../validations/subjectValidation');

// Middleware to check if user is logged in
const isAuthenticated = (req, res, next) => {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect('/login');
};

router.get('/', isAuthenticated, async (req, res) => {
    try {
        const subjects = await Subject.find({});
        res.render('subject/index', { subjects });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

router.get('/new', isAuthenticated, (req, res) => {
    res.render('subject/add', { error: null });
});

router.post('/', isAuthenticated, async (req, res) => {
    const { error } = subjectCreateValidation(req.body);
    if (error) {
        return res.render('subject/add', { error: error.details[0].message });
    }

    try {
        const newSubject = new Subject({
            subjectName: req.body.subjectName,
            price: req.body.price,
            image: req.body.image,
            teacherName: req.body.teacherName,
            units: req.body.units
        });
        await newSubject.save();
        res.redirect('/subject');
    } catch (err) {
        console.error(err);
        res.render('subject/add', { error: 'Error creating subject' });
    }
});

router.get('/:id/edit', isAuthenticated, async (req, res) => {
    try {
        const subject = await Subject.findById(req.params.id);
        if (!subject) {
            return res.status(404).send('Subject not found');
        }
        res.render('subject/edit', { subject, error: null });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

router.post('/:id/edit', isAuthenticated, async (req, res) => {
    const { error } = subjectUpdateValidation({
        price: req.body.price,
        image: req.body.image,
        teacherName: req.body.teacherName,
        units: req.body.units
    });

    if (error) {
        try {
            const subject = await Subject.findById(req.params.id);
            return res.render('subject/edit', { subject, error: error.details[0].message });
        } catch (err) {
            return res.status(500).send('Server Error');
        }
    }

    try {
        // Do not update subjectName
        await Subject.findByIdAndUpdate(req.params.id, {
            price: req.body.price,
            image: req.body.image,
            teacherName: req.body.teacherName,
            units: req.body.units
        });
        res.redirect('/subject');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
