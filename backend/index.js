import app from "./src/app.js";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

dotenv.config();

const port = process.env.PORT;
app.get("/", (req, res) => {
  res.send("hello app");
});
app.listen(port, () => {
  connectDB();
  console.log("server started at port:", port);
});
