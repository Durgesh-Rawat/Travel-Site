const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb+srv://durgesh:Durgesh%409927@cluster0.6z0anqg.mongodb.net/travel?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("Database is connected"))
  .catch(err => console.log("DB connection error: ", err));


const NewSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});


const User = mongoose.model("User", NewSchema);


app.get('/travel', async(req,res) => {
     const userdata = await User.find();
     res.json(userdata); 
});


app.post('/travel', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newData = new User({ name, email, message });
    await newData.save();
    res.status(201).json(newData);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong", details: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});