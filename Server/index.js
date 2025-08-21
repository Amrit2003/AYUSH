const dotenv = require("dotenv");
dotenv.config();
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
// console.log(cloudinary.config());

const express = require("express");
const app = express();
const cors = require("cors");
//const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const database = require("./config/database");

const fileUpload = require("express-fileupload");


const bodyParser = require("body-parser");


const userRoutes = require("./routes/User");
const formRouter = require("./routes/FormRouter");
const videoRouter = require("./routes/VideoRouter");
const investRouter = require("./routes/InvestRouter");
const contactRouter = require("./routes/ContactRouter");
const paymentRouter = require("./routes/PaymentRouter");
const RazorpayPayment = require("./routes/Payments");

dotenv.config();

const PORT = process.env.PORT || 4000;
database.connect();

app.use(express.json());
app.use(cookieParser());

app.use(
  fileUpload({
    useTempFiles: true,


  })
);

app.use(bodyParser.json());


app.use(
  cors({
     origin: "http://localhost:5173",
    //origin: "https://ayush-startup-portal-group4.vercel.app",
    credentials: true,
  })
);

app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/form", formRouter);
// app.use("/form", formRouter);
app.use("/video", videoRouter);
app.use("/api/v1/invest", investRouter);
app.use("/contact", contactRouter);
// app.use("/payment", paymentRouter);
app.use("/api/v1/payment", RazorpayPayment);

//defualt route
app.get("/", (req, res) => {
  return res.json({
    success: true,
    message: "Your server is running...",
  });
});

app.listen(PORT, () => {
  console.log(`App is running at ${PORT}`);
});
