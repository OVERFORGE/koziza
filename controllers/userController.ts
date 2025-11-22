import userModel from "@/models/userModel";
import bcrypt from "bcryptjs";

export async function registerUser(data: any) {
  const { name, email, password } = data;

  // check existing user
  const userExists = await userModel.findOne({ email });
  if (userExists) {
    return { error: "User already exists" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    name,
    email,
    password: hashedPassword,
  });

  return { message: "User registered", user };
}

export async function loginUser(data: any) {
  const { email, password } = data;

  const user: any = await userModel.findOne({ email });
  if (!user) return { error: "User not found" };

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return { error: "Invalid credentials" };

  return { message: "Login successful", user };
}
