const bcrypt = require("bcryptjs");
const {generateAccessToken} = require("./utils/token")
async function authentication(req,res){

        const user = await User.findOne({
        email: req.body.email
    });

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(
        req.body.password,
        user.password
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    // Authentication successful
    const accessToken = generateAccessToken(user);
    res.cookie("userToken",accessToken)

    res.status(200).json({
        success: true,
        message: "Login successful",
        token: accessToken
    });
}
module.exports = {
    authentication
}

