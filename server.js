const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Display uploaded images
app.use('/uploads', express.static(
    path.join(__dirname, 'uploads')
));

// Import Routes
const studentRoutes = require('./routes/studentRoutes');
const parentRoutes = require('./routes/parentRoutes');
const deptRoutes = require('./routes/deptRoutes');
const teacherRoutes = require('./routes/teacherRoutes');

// Import Upload Middleware
const upload = require('./middleware/upload');

// Home Route
app.get('/', (req, res) => {
    res.send("Server is running successfully!");
});

// Existing Routes
app.use('/students', studentRoutes);
app.use('/parents', parentRoutes);
app.use('/departments', deptRoutes);
app.use('/teachers', teacherRoutes);

// Registration and Profile Picture Upload
app.post('/register', upload.single('profile'), (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            message: "Please upload a profile picture!"
        });
    }

    const { name, email, gender, phone } = req.body;

    res.status(200).json({
        message: "Registration Successful!",
        name: name,
        email: email,
        gender: gender,
        phone: phone,
        profilePicture: req.file.filename,
        imagePath: '/uploads/' + req.file.filename
    });

});

// Upload Error Handling
app.use((err, req, res, next) => {

    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            message: err.message
        });
    }

    if (err) {
        return res.status(400).json({
            message: err.message
        });
    }

    next();

});

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {

        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    })
    .catch(err => {
        console.log("MongoDB Connection Error:", err.message);
    });