import express from "express";
import cors from "cors";
export const app = express();

app.use(cors(
  {
    origin: "http://localhost:3000",
    credentials: true
  }
));
app.use(express.json())

// Users - Hardcoded for the sake of this being an example vulnerability project

const USERS = [
  {username: "Jonathan", password: "1234", uid: 1, secretdata: "The password I use for everything is 1234. I hope nobody can see this!"},
  {username: "Admin", password: "admin", uid: 2, secretdata: "The company credit card number is 1432 4132 4132 1234"},
  {username: "Wen", password: "wen", uid: 3, secretdata: "My authentication token is fhifyf7dh7sd9hfds9"}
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
    //res.cookie("user", JSON.stringify(user), {
    //  httpOnly: true,
    //  secure: false,
    //  sameSite: 'lax',
    //  maxAge: 43200000 // 12 hours 
    //});
    //console.log(`${user.uid}`);
    //res.redirect(`/dashboard/${user.uid}`);
    console.log("USER: ", user)
    res.status(200).send(user)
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

// get user data
app.post("/user", async (req, res) => {
  console.log("GETTING USER DATA")
  const { uid } = req.body;
  const userdata = USERS.find(usr => usr.uid == uid)

  if(userdata) {
    console.log("HERE")
    return res.status(200).json(userdata)
  }
  else {
    return res.status(404).json()
  }
})

// app.listen(3000, () => {
//   console.log("Server is running");
// });
