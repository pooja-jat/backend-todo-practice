const jwt = require("jsonwebtoken");
const UserModal = require("../model/UserModal");

const authMiddlware = async (req, res, next) => {
  try {
    const token = req.headers.authorization;

    var decoded = jwt.verify(token, process.env.SECRET_KEY);

    const user = await UserModal.findOne({ _id: decoded.id });

    if (!user) {
      return res.status(401).json("Unauthorized");
    }

    req.body = user;

    next();
  } catch (error) {
    return res.status(401).json("Unauthorized");
  }
};

module.exports = authMiddlware;
