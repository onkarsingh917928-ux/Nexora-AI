
import jwt from "jsonwebtoken";

const genToken = (userID) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
  }

  return jwt.sign(
    { userID },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );
};

export default genToken;
