const express = require('express');
const path = require('node:path');
const assetPath = path.join(__dirname, 'public');
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(assetPath));
app.use(express.urlencoded({ extended: true }));

const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
];

app.get("/", (req, res) => {
    res.render("index", {title: "Mini Message Board", messages: messages });
});

app.get("/new", (req, res) => {
    res.render("new");
});

app.post("/new", (req, res) => {
    const newMessage = {
        user: req.body.user,
        text: req.body.text,        
        added: new Date()
    };
    messages.push(newMessage);
    res.redirect("/");
});

app.get("/message/:id", (req, res) => {
    const messageId = parseInt(req.params.id, 10);
    if (messageId >= 0 && messageId < messages.length) {
        const message = messages[messageId];
        res.render("message", { title: "Message Details", message: message });
    } else {
        res.status(404).send("Message not found");
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});