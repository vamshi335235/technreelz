const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const Work = require('../models/Work');
const Hero = require('../models/Hero');

// GET all services
router.get('/services', async (req, res) => {
    try {
        const services = await Service.find();
        res.json(services);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET all work
router.get('/work', async (req, res) => {
    try {
        const works = await Work.find();
        res.json(works);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// CREATE Service
router.post('/services', async (req, res) => {
    const service = new Service(req.body);
    try {
        const newService = await service.save();
        res.status(201).json(newService);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE Service
router.put('/services/:id', async (req, res) => {
    try {
        const updatedService = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedService);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE Service
router.delete('/services/:id', async (req, res) => {
    try {
        await Service.findByIdAndDelete(req.params.id);
        res.json({ message: 'Service deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// CREATE Work
router.post('/work', async (req, res) => {
    const work = new Work(req.body);
    try {
        const newWork = await work.save();
        res.status(201).json(newWork);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE Work
router.put('/work/:id', async (req, res) => {
    try {
        const updatedWork = await Work.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedWork);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE Work
router.delete('/work/:id', async (req, res) => {
    try {
        await Work.findByIdAndDelete(req.params.id);
        res.json({ message: 'Work deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// HERO ROUTES
// GET all hero slides
router.get('/hero', async (req, res) => {
    try {
        const slides = await Hero.find().sort({ order: 1 });
        res.json(slides);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// CREATE Hero Slide
router.post('/hero', async (req, res) => {
    const slide = new Hero(req.body);
    try {
        const newSlide = await slide.save();
        res.status(201).json(newSlide);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// UPDATE Hero Slide
router.put('/hero/:id', async (req, res) => {
    try {
        const updatedSlide = await Hero.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedSlide);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE Hero Slide
router.delete('/hero/:id', async (req, res) => {
    try {
        await Hero.findByIdAndDelete(req.params.id);
        res.json({ message: 'Hero slide deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// Contact Form submission
router.post('/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // 1. Save to Database
        const newContact = new Contact({ name, email, subject, message });
        await newContact.save();

        // 2. Transporter for Nodemailer (Placeholder)
        // In production, use real credentials from process.env
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        const mailOptions = {
            from: email,
            to: process.env.EMAIL_USER,
            subject: `TechNReelz Contact Form: ${subject || 'New Message'}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        };

        // Note: This will only work if EMAIL_USER and EMAIL_PASS are set
        // For now, we will attempt to send and catch error if not configured
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            await transporter.sendMail(mailOptions);
        }

        res.status(200).json({ success: true, message: 'Message sent and saved successfully!' });
    } catch (err) {
        console.error('Contact Form Error:', err);
        res.status(500).json({ message: 'Error processing message', error: err.message });
    }
});

module.exports = router;
