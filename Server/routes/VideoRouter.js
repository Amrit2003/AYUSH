
const express = require("express");
const router = express.Router();
const videoController = require("../controllers/VideoCont");


router.post("/upload", videoController.uploadVideo);

router.get('/:videoId', videoController.getVideoById);


router.get('/', videoController.getAllVideos);

module.exports = router;
