import bcrypt from "bcrypt";
import { getDBConnection } from "@/lib/db";
import { User } from "@/entities/User";

type RegisterInput = {
  name: string;
  email: string;
  password: string;
};

export const registerService = async ({ name, email, password }: RegisterInput) => {
  console.log("Starting registration for:", email);
  const db = await getDBConnection();
  console.log("DB Connection established for registration");
  const repo = db.getRepository(User);
  console.log("repo>>",repo)
  console.log("Registering user with email:", email);

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = repo.create({
    name,
    email,
    password: hashedPassword,
  });

  return repo.save(user);
};
