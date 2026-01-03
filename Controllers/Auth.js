// install becrypt
// npm install bcrypt

const bcrypt = require("bcrypt");
//import model because interact with DB

const User = require("../models/User");
//install and import
const jwt = require("jsonwebtoken");
const { options } = require("../routes/user");
require ("dotenv").config(); //process.env ke andr configuration load ho jyegi




//signup route handler
exports.signup = async (req,res) =>{
    try{
        // get data 
        const{name, email, password, role} = req.body;

        //check if user already exist 
        const existingUser = await User.findOne({email});


        if(existingUser) {
            return res.status(400).json ({
                success:false,
                message:'User already Exists',
            });

        }
   

        // secure password
        let hashedPassword;
        try {
            hashedPassword = await bcrypt.hash(password, 10);
        }
        catch(err) {
            return res.status(500).json({
                success:false,
                message:'Error in hashing Password',
            });
        }

// create entry for user 

const user = await User.create ({
    name,
    email,
    password:hashedPassword,
     role,
});
     return res.status(200).json ({
        success: true,
        message:'User Created Successfully',
     });

    }

    catch(error) {
        console.error(error);
        return res.status(500).json({
            success:false,
            message:"User cannot be registered, please try again later ", 
        }); 


    }
}
// hash - mtlb password secure

//login
exports.login = async(req,res) => {
    try{

        //step1-> data fetch
        const{email, password} = req.body;

        //step-2 validation on email and password
        if(!email || !password){ // if data dont inluce in email and password

        return res.status(400).json( {
            success: false,
            message: 'Please fill the details carefully'
        });
    }
    // check for registered user
    const user = await User.findOne({email});

    //  if not a registered user
    if(!user) {
        return res.status(401).json ({
            success:false,
            message: 'User is not registered',
            user,
        });
    }

    const payload = {
        email:user.email,
        id:user._id,
        role:user.role,
    };

    // verify password and generate a JWT function
    if(await bcrypt.compare(password,user.password)){

        //password match-> to login krwado
        // login hone kebdd 1. JWT_token create uske phle uska instance lena prega ! islea usko install krna prega
        // npm in jsonwebtoken

        // khud ka token create
        
        let token = jwt.sign(payload, process.env.JWT_SECRET,
            {
                expiresIn: "2h",
            });

            user.token = token;
            user.password = undefined;
            const options = {
                expires: new Date(Date.now() + 3 * 24*60 * 60 * 1000),
                httpOnly: true, 

            }
// you have to pass 3 parameters in cookies 
// 1. name of cookie
// 2.data of cookie
//3. some's option ie validation, expires, client side p options.

// Create a cookie
            res.cookie("token", token, options).status(200).json ({
                success: true,
                token,
                user,
                message:"User Logged in Successfully"
            });

        



    }
    else{
        //password don't match
        return res. status(403).json ({
            success:false,
            message:"Password Incorrect",

        });
    }

    }
    catch(error) {
        console.log(error);
        return res.status(500).json ({
            success: false,
            message: 'Login failure'
        })

    }
}
