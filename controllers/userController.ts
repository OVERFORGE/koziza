import userModel from "@/models/userModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import validator from "validator";

export async function loginUser(data: any) {
  const { email, password } = data;

  const user = await userModel.findOne({ email });
  if (!user) {
    return { success: false, message: "User doesn't exist" };
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return { success: false, message: "Invalid Password" };
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET!);

  return { success: true, token };
}

export async function registerUser(data: any) {
  const { name, email, password } = data;

  // Check if user exists
  const exists = await userModel.findOne({ email });
  if (exists) {
    return { success: false, message: "User already exists" };
  }

  // Validate input
  if (!validator.isEmail(email)) {
    return { success: false, message: "Invalid email format" };
  }

  if (password.length < 8) {
    return {
      success: false,
      message: "Password must be at least 8 characters",
    };
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const newUser = await userModel.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET!);

  return { success: true, token };
}
