const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async(req, res, next) => {

    console.log("Protected Route Accessed");

    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {

        try {

            token = req.headers.authorization.split(" ")[1];

            console.log("Token Received");

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            console.log("Token Verified");

            req.user = await User.findById(decoded.id).select(
                "-password"
            );

            console.log("User Authorized");

            next();

        } catch (error) {

            console.log("JWT Error");

            return res.status(401).json({
                message: "Not authorized",
            });
        }
    }

    if (!token) {

        console.log("No Token Found");

        return res.status(401).json({
            message: "No token",
        });
    }
};
module.exports = { protect };