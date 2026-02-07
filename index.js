import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import session from "express-session";
import passport from "./config/passport.js";
import userRoutes from "./routes/user.routes.js";


dotenv.config();
connectDB();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  session({
    secret: process.env.SESSION_SECRET_KEY,
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(passport.initialize());
app.use(passport.session());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/login", userRoutes);

app.get("/", (req, res) => {
  res.send("<h1>Home Page</h1><a href='/login/auth'>Login with Google</a>");
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});