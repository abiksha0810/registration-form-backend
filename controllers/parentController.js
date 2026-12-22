
const Parent = require('../schemas/parent');

// Add Parent
exports.addParent = async (req, res) => {
    try {
        const parent = new Parent(req.body);
        await parent.save();
        res.status(201).json(parent);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get Parents
exports.getParents = async (req, res) => {
    try {
        const parents = await Parent.find().populate('student');
        res.json(parents);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
