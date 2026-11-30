const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const { body } = require("express-validator");

const commentController = require("../controllers/comment.controller");

const commentRoute = express.Router();


const addCommentValidator = [
    body("text")
        .trim()
        .notEmpty()
        .withMessage("متن نظر الزامی است")
        .isLength({ min: 2, max: 1000 })
        .withMessage("متن نظر باید بین ۲ تا ۱۰۰۰ کاراکتر باشد"),
];


commentRoute.post("/add", authMiddleware, addCommentValidator, commentController.addComment);
commentRoute.get("/get/:id", commentController.getComments);
commentRoute.delete("/delete/:id", authMiddleware, commentController.deleteComment);
commentRoute.put("/update/:id", authMiddleware, addCommentValidator, commentController.updateComment);

module.exports = commentRoute;
