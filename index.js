const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/schemaDemo")
  .then(() => console.log("Database Connected"))
  .catch(err => console.error("Connection error:", err));

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  age: { type: Number, required: true }
});

const User = mongoose.model("User", userSchema);

async function insertUser() {
  try {
    const newUser = new User({
      name: "Vince",
      email: "vince@example.com",
      age: 21
    });
    await newUser.save();
    console.log("User inserted successfully!");
  } catch (err) {
    console.error("Insert error:", err);
  }
}

async function fetchUsers() {
  try {
    const users = await User.find();
    console.log("Fetched Users:", users);
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

async function runDemo() {
  await insertUser();
  await fetchUsers();
  mongoose.connection.close();
}

runDemo();