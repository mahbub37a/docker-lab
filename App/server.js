const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const PORT = 3000;

mongoose.connect("mongodb://mongo:27017/mydatabase")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
    name: String
});

const User = mongoose.model("User", UserSchema);

app.get("/", async (req, res) => {

    let users = await User.find();

    res.send(`
        <h1>Docker Multi Container App</h1>
        <h2>Saved Users:</h2>
        <pre>${JSON.stringify(users, null, 2)}</pre>

        <form method="POST" action="/add">
            <input type="text" name="name" placeholder="Enter Name"/>
            <button type="submit">Save</button>
        </form>
    `);
});

app.use(express.urlencoded({ extended: true }));

app.post("/add", async (req, res) => {

    const newUser = new User({
        name: req.body.name
    });

    await newUser.save();

    res.redirect("/");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});