import  { useEffect, useState } from "react";
import axios from "axios";

const VideoList = () => {
  const [videos, setVideos] = useState([]);


  const fetchVideos = async () => {
    try {
      const response = await axios.get("/api/videos");
      setVideos(response.data);
    } catch (error) {
      console.error("Error fetching videos:", error);
    } 
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg border border-gray-300 shadow-md mt-10">
      <h2 className="text-2xl font-semibold text-gray-800 text-center">
        Uploaded Videos
      </h2>
     
        <div className="mt-4 space-y-4">
          {videos.length > 0 ? (
            videos.map((video) => (
              <div
                key={video._id}
                className="border border-gray-300 rounded-md p-4"
              >
                <h3 className="text-lg font-semibold">{video.title}</h3>
                <p className="text-sm text-gray-600">{video.description}</p>
                <video controls className="w-full mt-2 rounded-md">
                  <source src={video.videoURL} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <p className="text-sm text-gray-500">
                  Uploaded on: {new Date(video.uploadedAt).toLocaleDateString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-center">No videos uploaded yet.</p>
          )}
        </div>
  
    </div>
  );
};

export default VideoList;
