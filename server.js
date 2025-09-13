const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB (local)
mongoose.connect("mongodb://127.0.0.1:27017/crudDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ User Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String
});
const User = mongoose.model("User", UserSchema);

// ✅ CRUD Routes
app.post("/create", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send("User created successfully");
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.put("/update/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, req.body);
  res.send("User updated successfully");
});

app.delete("/delete/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.send("User deleted successfully");
});

// ✅ Start server
app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000");
});
