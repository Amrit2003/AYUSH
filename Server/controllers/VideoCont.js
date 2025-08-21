const cloudinary = require('../config/cloudinary')
const Video = require('../models/Video');

exports.uploadVideo = async (req, res) => {
  try {
    const { title, description, owner } = req.body;
    //console.log(req.body)

    if (!req.files || !req.files.videoFile) {
      return res.status(400).json({ error: "No video file provided" });
    }

    const { videoFile } = req.files;


    const validVideoTypes = ["video/mp4", "video/webm", "video/ogg"];
    if (!validVideoTypes.includes(videoFile.mimetype)) {
      return res
        .status(400)
        .json({ error: "Please upload a valid video file (MP4, WebM, OGG)" });
    }


    const cloudinaryResponse = await cloudinary.v2.uploader.upload(
      videoFile.tempFilePath,
      { resource_type: "video" }
    );


    if (!cloudinaryResponse) {
      return res.status(500).json({ error: "Failed to upload video" });
    }

    const newVideo = new Video({
      title,
      description,
      videoURL: cloudinaryResponse.secure_url,
      publicId: cloudinaryResponse.public_id,
      owner,
    });

    await newVideo.save();

    return res.status(200).json({
      message: "Video uploaded and saved successfully",
      video: newVideo,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: "Failed to upload video",
      details: error.message,
      stack: error.stack,
    });
  }
};


exports.getVideoById = async (req, res) => {
  try {
    const { videoId } = req.params;

    const video = await Video.findById(videoId).populate('owner', 'name email');

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    return res.status(200).json(video);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch video', details: error.message });
  }
};


exports.getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().populate('owner', 'name email');

    return res.status(200).json(videos);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch videos', details: error.message });
  }
};

