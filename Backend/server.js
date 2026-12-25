require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Booking = require("./Models/Booking");
const User = require("./Models/User");
const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("MongoDB Connected ✅");

})

.catch((error) => {

    console.log(error);

});
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

/* ROUTE */

app.get("/", (req, res) => {

    res.send("Quivic Backend Running Successfully 🚀");

});
/* API ROUTE */

app.get("/api/message", (req, res) => {

    res.json({

        message:"Hello from Quivic Backend 🚀"

    });

});
/*BOOKING API */
app.post("/api/book-event", async (req, res) => {

    try {

        const booking = new Booking({

            name: req.body.name,

            eventType: req.body.eventType,

            eventDate: req.body.eventDate,

            budget: req.body.budget,

            details: req.body.details,

userEmail:req.body.userEmail

        });

        await booking.save();

        res.json({

            message: "Booking Saved Successfully ✅"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Error saving booking"

        });

    }

});
/* REGISTER API */

/* REGISTER API */

app.post("/api/register", async (req, res) => {

    try {

        const hashedPassword =
        await bcrypt.hash(req.body.password, 10);

        const newUser = new User({

            name:req.body.name,

            email:req.body.email,

            password:hashedPassword,

            role:"user"

        });

        await newUser.save();

        res.json({

            message:"User Registered Successfully ✅"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            message:"Registration Failed"

        });

    }

});
/* LOGIN API */

app.post("/api/login", async (req, res) => {

    try {

        const user = await User.findOne({

            email:req.body.email

        });

        if(!user){

            return res.status(400).json({

                message:"User not found"

            });

        }

        const isPasswordCorrect = await bcrypt.compare(

            req.body.password,
            user.password

        );

        if(!isPasswordCorrect){

            return res.status(400).json({

                message:"Invalid Password"

            });

        }

     const token = jwt.sign(

    {

        email:user.email

    },

    JWT_SECRET,

    {

        expiresIn:"1d"

    }

);

 res.json({

    message:"Login Successful ✅",

    token:token,

    role:user.role

});

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Login Failed"

        });

    }

});
/* PROFILE API */

app.get("/api/profile", async (req, res) => {

    try {

        const token = req.headers.authorization;

        const verified = jwt.verify(token, JWT_SECRET);

        const user = await User.findOne({

            email:verified.email

        });

        res.json({

            name:user.name,

            email:user.email

        });

    }

    catch(error){

        console.log(error);

        res.status(401).json({

            message:"Unauthorized"

        });

    }

});
/* GET BOOKINGS API */

app.get("/api/bookings", async (req, res) => {

    try {

        const email = req.query.email;

        const role = req.query.role;

        let bookings;

        if(role === "admin"){

            bookings = await Booking.find();

        }

        else if(role === "manager"){

            bookings = await Booking.find({

                assignedManager:email

            });

        }
        else if(role === "worker"){

    bookings = await Booking.find({

        assignedWorker:email

    });

}

else{

    bookings = await Booking.find({

        userEmail:email

    });

}

        

        res.json(bookings);

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Error fetching bookings"

        });

    }

});
/* DELETE BOOKING API */

app.delete("/api/bookings/:id", async (req, res) => {

    try {

        await Booking.findByIdAndDelete(req.params.id);

        res.json({

            message:"Booking Deleted Successfully"

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Delete Failed"

        });

    }

});
/* UPDATE BOOKING API */

app.put("/api/bookings/:id", async(req,res)=>{

    try{

        await Booking.findByIdAndUpdate(

            req.params.id,

            req.body

        );

        res.json({

            message:"Booking Updated Successfully"

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Update Failed"

        });

    }

});
/* GET ALL USERS */

app.get("/api/users", async (req, res) => {

    try{

        const users = await User.find();

        res.json(users);

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Failed to Fetch Users"

        });

    }

});
/* UPDATE USER ROLE */

app.put("/api/users/:id", async (req, res) => {

    try{

        await User.findByIdAndUpdate(

            req.params.id,

            {

                role:req.body.role

            }

        );

        res.json({

            message:"Role Updated Successfully ✅"

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Role Update Failed"

        });

    }

});
/* ASSIGN EVENT MANAGER */

app.put("/api/assign-manager/:id",

async (req, res) => {

    try{

        await Booking.findByIdAndUpdate(

            req.params.id,

            {

                assignedManager:req.body.assignedManager

            }

        );

        res.json({

            message:"Manager Assigned Successfully ✅"

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Assignment Failed"

        });

    }

});
/* ASSIGN WORKER */

app.put("/api/assign-worker/:id",

async (req, res) => {

    try{

        await Booking.findByIdAndUpdate(

            req.params.id,

            {

                assignedWorker:req.body.assignedWorker,

                workerTask:req.body.workerTask

            }

        );

        res.json({

            message:"Worker Assigned Successfully ✅"

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Worker Assignment Failed"

        });

    }

});
/* SERVER */

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});
/* ANALYTICS API */

app.get("/api/analytics", async (req, res) => {

    try {

        const totalBookings = await Booking.countDocuments();

        const totalUsers = await User.countDocuments();

        const bookings = await Booking.find();

        let totalRevenue = 0;

        bookings.forEach((booking)=>{

            totalRevenue += Number(booking.budget);

        });

        res.json({

            totalBookings,
            totalUsers,
            totalRevenue

        });

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            message:"Analytics Error"

        });

    }

});