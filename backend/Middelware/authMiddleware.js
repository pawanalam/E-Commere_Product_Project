
const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        // console.log(token);
        
        if (!token) {
            return res.status(401).json({
                message: "Token not found. Please login."
            });
        }

        const jwtToken = token.replace("Bearer ", "");
        // console.log("empty token : ",jwtToken);

        const verifyToken = jwt.verify(
            jwtToken,
            process.env.JWT_SECRET
        );
        // console.log(verifyToken);

        req.user = verifyToken;
        // console.log(req.user );
    
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

module.exports = authMiddleware;
