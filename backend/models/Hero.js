const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    highlight: { type: String },
    description: { type: String, required: true },
    image: { type: String, required: true },
    tags: [{ type: String }],
    category: { type: String },
    order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Hero', heroSchema);
