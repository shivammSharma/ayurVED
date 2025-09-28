const mongoose = require("mongoose")
const Schema = mongoose.Schema

const ayurSchema = new Schema({
    Food_Name: String,
    Form: String,
    Calories_kcal_per_100g: Number,
    Protein_g: Number,
    Carbs_g: Number,
    Fat_g: Number,
    Rasa:String,
    Virya:String,
    Guna:String,
    Vipaka:String,
    EaseOfDigestion:String,
    Typical_Dosha_Impact:String,
    Source_NutrientData:String,
    Source_AyurvedaData:String
})

const Listing = mongoose.model("Listing",ayurSchema)
module.exports = Listing