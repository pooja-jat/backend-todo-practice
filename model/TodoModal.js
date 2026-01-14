const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    title: {
      type: String,
      maxlength: 30,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "inprogress", "done"],
      default: "pending",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
const TodoModal = mongoose.model("Todos", schema);

module.exports = TodoModal;
