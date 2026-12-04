const jwt = require("jsonwebtoken");

function generateAccessToken(user){

    const token = jwt.sign(
            {
                id: user.id
            },
            process.env.JWT
        );
    return token;
}

module.exports = {
    generateAccessToken
}


