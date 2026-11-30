const jwt = require('jsonwebtoken')


const adminMiddleware = (req, res, next) => {
    console.log("Inside auth middleware");
    const token = req.headers['authorization'].split(' ')[1]
    // console.log(token)
    if (token) {
        try {
            //verify user whether the user is logged in
            const jwtResponse = jwt.verify(token, process.env.jwtSecret)
            console.log(jwtResponse);
            req.payload = jwtResponse.userMail

            //for admin authentication
            const role = jwtResponse.role
            if (role == 'admin') {
                next()
            }
            else {
                res.status(401).json("Authorisation Failed")
            }

        }
        catch (err) {
            res.status(401).json("Invalid Token", err)
        }
    }
    else {
        res.status(401).json("Authorisation Failed")
    }

}


module.exports = adminMiddleware