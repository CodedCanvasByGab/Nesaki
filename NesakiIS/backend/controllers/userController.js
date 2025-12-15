import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const authUser = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({
    $or: [
      { username: username.toLowerCase() },
      { email: username.toLowerCase() },
    ],
  });

  if (user && (await user.matchPassword(password))) {
    res.json({
      status: "success",
      _id: user._id,
      username: user.username,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({
      status: "error",
      message: "Invalid credentials or user not found",
    });
  }
};

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  const userExists = await User.findOne({
    $or: [{ username: username.toLowerCase() }, { email: email.toLowerCase() }],
  });

  if (userExists)
    return res
      .status(400)
      .json({ status: "error", message: "User or email already exists" });

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    if (user) {
      res.status(201).json({
        status: "success",
        _id: user._id,
        username: user.username,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ status: "error", message: "Invalid user data" });
    }
  } catch (error) {
    console.error("Database registration failed:", error.message);
    res.status(500).json({
      status: "error",
      message: "Server error during registration. Check console for details.",
    });
  }
};

const authAdmin = async (req, res) => {
  const { admin_username, admin_password } = req.body;

  const adminUser = await User.findOne({
    username: admin_username.toLowerCase(),
    isAdmin: true,
  });

  if (adminUser && (await adminUser.matchPassword(admin_password))) {
    res.json({
      status: "success",
      _id: adminUser._id,
      username: adminUser.username,
      isAdmin: adminUser.isAdmin,
      token: generateToken(adminUser._id),
    });
  } else {
    res.status(401).json({
      status: "error",
      message: "Invalid credentials",
    });
  }
};

export { authAdmin, authUser, registerUser };
