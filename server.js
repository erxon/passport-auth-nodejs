const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const auth = require("./routes/auth.route");
const initializePassport = require("./config/passport.config");
const passport = require("passport");
const session = require("express-session");
const helmet = require("helmet");
const MongoStore = require("connect-mongo");

const app = express();

/*
Uncomment this line if the server will be deployed in render
app.set("trust proxy", 1);
*/

dotenv.config();
const port = process.env.PORT || 8080;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to database"))
  .catch((err) => console.log(err));

app.use(helmet());
app.use(bodyParser.urlencoded());
app.use(bodyParser.json());

app.use(
  cors({
    origin: [process.env.ORIGIN],
    credentials: true,
  })
);

app.use(express.json());

// Initialize MongoStore for storing sessions
app.use(
  session({
    secret: process.env.PASSPORT_SECRET,
    resave: false,
    saveUninitialized: false,
    rolling: true,
    name: "sessionId",
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: "sessions",
      ttl: 1000 * 60 * 60,
    }),
    cookie: {
      sameSite: "none",
      httpOnly: false,
      secure: true,
      maxAge: 1000 * 60 * 60,
    },
  })
);

//Initialize Passport
initializePassport(passport);

app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use(`${version}/users`, userRoute);

app.listen(port, () => {
  console.log("Server is running on port", port);
});
