const express = require("express");
const cors = require("cors");
const app = express()

app.use(cors());
app.use(express.json())

// Users - Hardcoded for the sake of this being an example vulnerability project

const USERS = [
  {username: "Jonathan", password: "1234", uid: 1, secretdata: "The password I use for everything is 1234. I hope nobody can see this!"},
  {username: "test", password: "test", uid: 2, secretdata: "test data"}
];

app.get("/", (req, res) => {
  res.send("This is a test");
});

// login
app.post("/login", async (req, res) => {
  console.log(req.body);
  const {username, password} = req.body;
  const user = USERS.find(usr => usr.username === username && usr.password === password);
  
  if (user) {
    res.cookie("user", JSON.stringify(user), {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 43200000 // 12 hours 
    });
    res.redirect('/dashboard');
    res.status(200).send(JSON.stringify(user))
  } else {
    res.status(401).send(JSON.stringify({error: "Incorrect credentials"}))
  }
})

// logout
app.post("/logout", async (req, res) => {
  res.clearCookie("user", {
    secure: false
  })
})


app.listen(3001, () => {
  console.log("Server is running")
});
