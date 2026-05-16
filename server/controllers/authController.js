const User = require('../models/userModel');

const registerController = async (req, res) => {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
        return res.status(400).send({
            success: false,
            message: 'Please provide all fields'
        });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).send({
            success: false,
            message: 'User already exists, please login'
        });
    }

    const user = await User.create({ name, email, password });
    const token = user.createJWT();

    res.status(201).send({
        success: true,
        message: 'User registered successfully',
        user: {
            name: user.name,
            email: user.email,
            location: user.location
        },
        token
    });
};

const loginController = async (req, res) => {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
        return res.status(400).send({
            success: false,
            message: 'Please provide all fields'
        });
    }

    // Find user by email
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        return res.status(401).send({
            success: false,
            message: 'Invalid Credentials'
        });
    }

    // Compare password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        return res.status(401).send({
            success: false,
            message: 'Invalid Credentials'
        });
    }

    const token = user.createJWT();
    res.status(200).json({
        success: true,
        message: 'Login successfully',
        user: {
            name: user.name,
            email: user.email,
            location: user.location
        },
        token
    });
};

module.exports = { registerController, loginController };
