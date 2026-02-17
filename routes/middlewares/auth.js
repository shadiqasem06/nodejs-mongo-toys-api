import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try {
    const token = req.header("key-api-x");
    if (!token) {
      return res.status(401).json({ msg: "Missing token (key-api-x)" });
    }

    const secret = process.env.JWT_SECRET || "123";
    const payload = jwt.verify(token, secret);

    req.user = payload; // expected: { _id: "216147785", ... }
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};
