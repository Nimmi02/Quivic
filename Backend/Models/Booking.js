const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    name: String,

    eventType: String,

    eventDate: String,

    budget: Number,

    details: String,
    userEmail:String,
    assignedManager:String,
    assignedWorker:String,
    workerTask:String,

status:{
    type:String,
    default:"Pending"
}

});

module.exports = mongoose.model("Booking", bookingSchema);