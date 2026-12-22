
const Student = require('../schemas/student');

// Add Student
exports.addStudent = async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Get Students
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('department');
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
