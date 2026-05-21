import { User } from "@/entities/User";
import { getDBConnection } from "@/lib/db";
import bcrypt from "bcrypt";

// Function to create a new user
export const createUser = async (
  name: string,
  email: string,
  password: string
) => {
  const db = await getDBConnection(); // 🔥 THIS CONNECTS SAFELY ONLY ONCE

  const userRepo = db.getRepository(User);
    const hashedPassword = await bcrypt.hash(password, 10); // 10 = salt rounds


  const newUser = userRepo.create({
    name,
    email,
        password: hashedPassword,   // Save hashed password

  });

  return await userRepo.save(newUser);
};

// Function to get all users
export const getUsers = async () => {
  const db = await getDBConnection(); // 🔥 THIS CONNECTS SAFELY ONLY ONCE

  const userRepository = db.getRepository(User);
  return await userRepository.find(); // Get all users
};
