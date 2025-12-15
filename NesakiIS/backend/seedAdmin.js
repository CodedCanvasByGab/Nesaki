import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./models/User.js";

dotenv.config();

const ADMIN_USERNAME = "nesaki";
const ADMIN_EMAIL = "nesaki18@gmail.com";
const ADMIN_PASSWORD = "wanderer";

const connectDB = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    if (!MONGO_URI) {
      console.error("FATAL ERROR: MONGO_URI is not defined in the .env file.");
      return null;
    }

    const conn = await mongoose.connect(MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`!!! DATABASE CONNECTION ERROR: ${error.message}`);
    return null;
  }
};

const seedAdmin = async () => {
  const conn = await connectDB();
  if (!conn) return;

  try {
    const adminExists = await User.findOne({
      $or: [
        { username: ADMIN_USERNAME.toLowerCase() },
        { email: ADMIN_EMAIL.toLowerCase() },
      ],
    });

    if (adminExists) {
      console.log(`Admin user '${ADMIN_USERNAME}' already exists. Skipping.`);
      if (!adminExists.isAdmin) {
        adminExists.isAdmin = true;
        await adminExists.save();
        console.log(`Updated existing user to isAdmin: true.`);
      }
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, salt);
    const adminUser = await User.create({
      username: ADMIN_USERNAME,
      email: ADMIN_EMAIL,
      password: hashedPassword,
      isAdmin: true,
    });

    console.log("Admin account created successfully!");
    console.log(`Username: ${adminUser.username}, Email: ${adminUser.email}`);
  } catch (error) {
    console.error("Error creating admin user:", error);
  } finally {
    mongoose.connection.close();
    console.log("Database connection closed.");
  }
};

seedAdmin();
