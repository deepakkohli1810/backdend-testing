require('dotenv').config()

const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello world");
});
app.get("/twitter", (req, res) => {
  res.send("deepakkohli1018");
});

app.get("/login", (req, res) => {
  res.send("<h1>Welcome to the login</h1>");
});

app.get("/youtube" , (req, res)=>{
  res.send("<h2> this channel belongs to the  Deepak </h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
