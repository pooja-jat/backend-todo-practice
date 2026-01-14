const UserModal = require("../model/UserModal");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// simple email validator (same regex used in schema)
const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json("Please fill all fields");
    }

    if (!isValidEmail(email)) {
      return res.status(400).json("Please provide a valid email");
    }

    if (password.length < 6) {
      return res.status(400).json("Password must be 6 character long");
    }

    // check duplicate email
    const existing = await UserModal.findOne({
      email: email.toLowerCase().trim(),
    });
    if (existing) {
      return res.status(400).json("Email already in use");
    }

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    await UserModal.create({
      name,
      email: email.toLowerCase().trim(),
      password: hash,
    });
    return res.status(201).json({
      message: "User has been registered successfully.",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json("Something went wrong");
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json("Please fill all fields");
    }

    if (!isValidEmail(email)) {
      return res.status(400).json("Please provide a valid email");
    }

    const user = await UserModal.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      return res.status(400).json("User does not exist");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json("Incorrect Password");
    }

    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });

    return res.status(200).json({
      message: "Logged in successfully",
      token,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json("Something went wrong");
  }
};

module.exports = { login, register };
