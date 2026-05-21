import bcrypt from "bcrypt";
import { getDBConnection } from "@/lib/db";
import { User } from "@/entities/User";
import { createAccessToken, createRefreshToken } from "@/utils/jwt";

export const loginService = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  const db = await getDBConnection();
  const repo = db.getRepository(User);

  const user = await repo.findOne({ where: { email } });
  if (!user) return null;

  const match = await bcrypt.compare(password, user.password);
  if (!match) return null;

  const accessToken = createAccessToken(user);
  const refreshToken = createRefreshToken(user);

  // ❗ NEVER return password
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    accessToken,
    refreshToken,
  };
};
