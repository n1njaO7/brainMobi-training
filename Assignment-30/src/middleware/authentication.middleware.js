const bcrypt = require("bcryptjs");

async function authentication(req,res,next){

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

    res.status(200).json({
        success: true,
        message: "Login successful",
        token: accessToken
    });
    next ();
}
module.exports = {
    authentication
}

