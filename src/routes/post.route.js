const express = require("express");
const authMiddlewares = require("../middlewares/auth.middlewares")
const createPostController = require("../controllers/post.controller")
const multer = require('multer')
const router = express.Router();

const upload = multer({storage:multer.memoryStorage()})

router.post("/",authMiddlewares,upload.single("image") ,createPostController)

module.exports=router;