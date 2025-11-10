const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const initializePassport = require("./config/passport.config");
const passport = require("passport");
const session = require("express-session");
const helmet = require("helmet");
const MongoStore = require("connect-mongo");
const rateLimit = require("express-rate-limit");
const { xss } = require("express-xss-sanitizer");
const logger = require("./utilities/logger.util");
const app = express();

/*
Uncomment this line if the server will be deployed in render
app.set("trust proxy", 1);
*/

dotenv.config();
const port = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => logger.info("Successfully connected to MongoDB"))
  .catch((err) => logger.error(err));

app.use(helmet());

// Body parser - get incoming form inputs
logger.info("Initializing body parser");
app.use(bodyParser.urlencoded());
app.use(bodyParser.json());

// Clean inputs
logger.info("Initializing sanitizers");
app.use(xss());

// CORS
logger.info("Initializing CORS");
app.use(
  cors({
    credentials: true,
  })
);

// JSON
logger.info("Initializing JSON");
app.use(express.json());

// Initialize MongoStore for storing sessions
logger.info("Initializing MongoStore");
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
      maxAge: 1000 * 60 * 60,
    },
  })
);

//Initialize Passport
logger.info("Initializing Passport");
initializePassport(passport);
app.use(passport.initialize());
app.use(passport.session());

// Add Rate Limiter for APIs
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again after 10 minutes",
});

app.use("/api/", limiter);

// Routes
logger.info("Routes Loaded");
app.use("/api/users", require("./routes/user.route"));
app.use("/api/auth", require("./routes/auth.route"));
logger.info("/api/users/");

app.listen(port, () => {
  logger.info(`Server is running on port ${port}`);
});
