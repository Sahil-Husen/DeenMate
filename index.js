const express = require("express");
const connectDB = require("./config/db");
const hadithRoutes = require("./routes/hadithRoutes");
const authRoutes = require("./routes/authRoutes");
const bookPdfRoutes = require("./routes/booksPdfRoutes");

const categoryRoutes = require("./routes/categoryRoutes");

const bookAdd = require("./routes/booksPdfRoutes"); // this is  the routes of add pdf book and url also fetch it

const app = express();
app.use(express.json());
// app.use(cookieParser());

app.use(express.urlencoded({ extended: true })); // built-in parser for form data

connectDB();

app.use("/api/auth", authRoutes); // For authentication

app.use("/api/hadith", hadithRoutes); // for add,fetch,update and delete the hadith

app.use("/api/book-upload", bookPdfRoutes); // This is api that store the book pdf at cloudinary and fetch it from cloudinary!



// Add and Fetch category
app.use("/api/category", categoryRoutes); // 10 August 2025

app.use("/api/add-book", bookAdd); // 10 Aug 2025

app
  .get("/", (req, res) => {
    res.send("Hello from server");
  })
  .listen(process.env.PORT, () => {
    console.log("Server is listenning on", process.env.PORT);
  });
