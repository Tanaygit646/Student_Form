const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = 9000;

mongoose.connect("mongodb://127.0.0.1:27017/Experiment")
.then(() => console.log("Mongo db is connected"))
.catch(err => console.log("Error to connect with mongodb"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "views");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    roll: { type: Number, required: true, unique: true },
    marks: { type: Number, required: true },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

app.get("/", async (req, res) => {
    const students = await User.find()
    res.render("body", { students });
});

app.post("/url", async (req, res) => {
    try {
        const { name, roll, marks } = req.body;
        const user = new User({ name, roll, marks });
        await user.save();
        res.redirect("/");
    } catch (err) {
        res.send(`<h2>Error: ${err.message}</h2><a href="/">Try Again</a>`);
    }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
