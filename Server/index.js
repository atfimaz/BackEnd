let express = require("express");
require("dotenv").config();
let cors = require("cors");
const authrouter = require("./Routes/auth");
const deptrouter = require("./Routes/department");
const connectToDatabase = require("./dataBase/db");

connectToDatabase();
let app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authrouter);
app.use("/api/department", deptrouter);

app.listen(process.env.PORT, () => {
  console.log(`server started sucessfully on port ${process.env.PORT}`);
});
