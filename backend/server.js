import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser"
export const app = express();

app.use(cors(
  {
    origin: "http://localhost:3000",
    credentials: true
  }
));
app.use(express.json())
app.use(cookieParser("secret here"))


function authorize(req, res, next) {
  const uid = Number(req.signedCookies.uid)
  const user = USERS.find(usr => usr.uid === uid)
  if(user) {
    req.user = user
    next()
  }
  else {
    return res.status(401).json()
  }
}


// Users - Hardcoded for the sake of this being an example vulnerability project
const USERS = [
  {username: "Jonathan", password: "1234", uid: 1, secretdata: "The password I use for everything is 1234. I hope nobody can see this!"},
  {username: "Admin", password: "admin", uid: 2, secretdata: "The company credit card number is 1432 4132 4132 1234"},
  {username: "Wen", password: "wen", uid: 3, secretdata: "My authentication token is fhifyf7dh7sd9hfds9"}
];



// login
app.post("/login", async (req, res) => {
  const {username, password} = req.body;
  const user = USERS.find(usr => usr.username === username && usr.password === password);
  
  if (user) {
    res.cookie("uid", String(user.uid), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: 'lax',
      maxAge: 43200000, // 12 hours
      signed: true
    });
    res.status(200).json({uid: user.uid, username: user.username})
  } else {
    res.status(401).send(JSON.stringify({error: "Incorrect credentials"}))
  }
})


// logout
app.post("/logout", async (req, res) => {
  res.clearCookie("uid", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: 'lax',
      signed: true
  })
  res.sendstatus(204)
})


// get user data
app.post("/user", authorize, async (req, res) => {
  const {password, ...rest} = req.user
  res.status(200).json(rest)
})

app.listen(3001, () => {
  console.log("Server is running")
});
