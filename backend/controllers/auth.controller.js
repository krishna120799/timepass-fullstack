const fs = require("fs");
const crypto = require("crypto");
const { findAllData, insertData, findByEmail, findByID } = require("../utils/utils");
const userpath = "./db/users.json";
const JWT = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const SALT_ROUNDS = 10

const JWT_SECRET = "nv854y854y0m5nhym8n0hyn0yh5ny08hyn"

const register_controller = async (req, res) => {
    try {
        const { username, age, email, password, gender, profile_url } = req.body;

        if (!username || !age || !email || !password || !gender) {
            return res.status(400).json({ message: "insufficent data" });
        }

        const allusers = findAllData(userpath);
        const isEmailExist = allusers.find((user) => user.email === email);
        if (isEmailExist) {
            return res.status(409).json({ message: "Email is already register." });
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS)
        console.log(hashedPassword);

        const newUser = {
            id: crypto.randomUUID(),
            username,
            age,
            email,
            password: hashedPassword,
            gender,
            profile_url: profile_url || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
        };

        const result = insertData(userpath, newUser);
        if (!result) {
            return res.status(500).json({ message: "Failed to register" });
        }

        res.status(201).json({ message: "Register successfully" });
    } catch (error) {
        res.status(500).json({ message: "internal server error", error });
    }
};


const login_controller = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: "email and password are required" })
        }
        const currentUser = findByEmail(email);

        if (!currentUser) return res.status(404).json({ message: "Email is not register" })

        const isMatch = await bcrypt.compare(password, currentUser.password)
        if (!isMatch) return res.status(400).json({ message: "password is incorrect" })

        const token = JWT.sign({ userid: currentUser.id }, JWT_SECRET, { expiresIn: 60 * 60 })

        res.status(200).json({ message: "Login successfully", token })

    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}

const token_verify_controller = (req, res) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        JWT.verify(token, JWT_SECRET, (err, decoded) => {
            if (err) {
                if (err.name === "TokenExpiredError") return res.status(401).json({ message: "your token is expired", status: false })
                if (err.name === "JsonWebTokenError") return res.status(401).json({ message: "Malware token", status: false })
                return res.status(401).json({ message: "Invalid token", status: false })
            }
            const currentUser = findByID(decoded.userid)
            if (!currentUser) return res.status(404).json({ message: "User not found", status: false })
            res.status(200).json({
                message: "token received",
                status: true,
                user: {
                    username: currentUser.username,
                    profile_url: currentUser.profile_url
                }
            })
        })


    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }

}

module.exports = { register_controller, login_controller, token_verify_controller };