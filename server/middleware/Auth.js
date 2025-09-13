import jwt from "jsonwebtoken";

const authMiddle = async (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ success: false, message: "Login first" });
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = decode.id

    next()
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "error ho gya" });
  }
};

export default authMiddle;
