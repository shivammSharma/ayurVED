const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const bodyParser = require("body-parser")
const Listing = require("./models/listing.js")

const app = express()
mongoose.connect('mongodb://127.0.0.1:27017/test');

const Cat = mongoose.model('Cat', { name: String });

const kitty = new Cat({ name: 'Zildjian' });
kitty.save().then(() => console.log('meow'));

app.use(cors())
app.use(bodyParser.json())

app.get("/b",(req,res)=>{
    res.send("Hello world")
})
app.get("/hello",async (req,res)=>{
    const allListing = await Listing.find({})
    res.json(allListing)
    }
    )

app.listen(8080,(req,res)=>{
    console.log("I'm running yeaaaa")
})