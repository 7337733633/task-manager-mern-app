import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;

  console.log("HEADER:", header); // 👈 add this

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token Missing" });
  }

  const token = header.split(" ")[1];

  console.log("TOKEN:", token); // 👈 add this

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.log("JWT ERROR:", error.message); // 👈 add this
    return res.status(401).json({ message: "Invalid Token" });
  }
};
