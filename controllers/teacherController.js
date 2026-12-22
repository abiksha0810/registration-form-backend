
const Teacher = require('../schemas/teacher');

// Add Teacher
exports.addTeacher = async (req, res) => {
    try {
        const teacher = new Teacher(req.body);
        await teacher.save();
        res.status(201).json(teacher);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get Teachers
exports.getTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find().populate('department');
        res.json(teachers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
