const mongoose = require("mongoose")



async function connectToDB() {
    const uri = process.env.MONGO_URI
    console.log(uri)


    try {
        await mongoose.connect(uri,{
            serverSelectionTimeoutMS: 5000,
            family: 4
        })

        console.log("Connected to Database")
    }
    catch (err) {
        console.log(err)
    }
}

module.exports = connectToDB