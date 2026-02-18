const connectToDatabase = require("./dataBase/db");
let user = require("./models/user");
let bcrypt = require("bcrypt");

const userRegister = async () => {
  connectToDatabase();
  try {
    let hashPassword = await bcrypt.hash("admin", 10);
    let newUser = new user({
      name: "aatif",
      email: "atfimaz@gmail.com",
      role: "admin",
      password: hashPassword,
    });

    newUser.save();
  } catch (err) {
    console.log(err);
  }
};

userRegister();
