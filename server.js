import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import "dotenv/config";


import User from "./models/User.js";
import auth from "./middleware/auth.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("JWT Login API Running");
});

app.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    const oldUser = await User.findOne({ email });

    if (oldUser) {
        return res.status(400).json({
            message: "User Already Exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    res.status(201).json({
        message: "User Registered Successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    });
});

app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: "User Not Found"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({
            message: "Invalid Password"
        });
    }

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.json({
        message: "Login Successful",
        token
    });
});

app.get("/profile", auth, async (req, res) => {

    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
        return res.status(404).json({
            message: "User Not Found"
        });
    }

    res.json({
        message: "Profile Fetched Successfully",
        user
    });
});


mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });