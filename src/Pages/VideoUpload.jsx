import { useState } from "react";
import { FaUpload } from "react-icons/fa";
import axios from "axios";
function VideoUpload() {
  const [videoTitle, setVideoTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const allowedTypes = ["video/mp4", "video/webm", "video/ogg"];

    if (file && allowedTypes.includes(file.type)) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setError("");
    } else {
      setError("Please upload a valid video file (MP4, AVI, MOV, MKV)");
      setVideoFile(null);
      setVideoPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (videoFile) {
      const validVideoTypes = ["video/mp4", "video/webm", "video/ogg"];

      if (!validVideoTypes.includes(videoFile.type)) {
        alert("Please upload a valid video file (MP4, WebM, OGG).");
        return;
      }

      // console.log("Video Title:", videoTitle);
      // console.log("Description:", description);
      // console.log("Selected File:", videoFile);

      const owner = "65127c7f7f73b4a8c12d9a01";
      ;
      const formData = new FormData();
      formData.append("videoFile", videoFile);
      formData.append("title", videoTitle);
      formData.append("description", description);
      formData.append("owner", owner)

      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      try {

        const response = await axios.post("http://localhost:8000/video/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });


        if (response.status === 200) {
          alert(response.data.message);

          setVideoTitle("");
          setDescription("");
          setVideoFile(null);
        }
      } catch (error) {
        console.error("Error uploading video:", error);
        alert(
          "Error uploading video: " +
          (error.response?.data?.error || error.message)
        );
      }
    } else {
      alert("Please select a video file to upload.");
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 bg-gray-100">
      <div className="max-w-md w-full bg-white p-8 rounded-lg border border-gray-300 shadow-lg">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            Upload Your Video
          </h2>
          <p className="mt-1 text-sm text-gray-600">
            Submit a video relevant to your AYUSH startup.
          </p>
        </div>

        <form className="mt-6 space-y-6" onSubmit={handleSubmit}>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="videoTitle"
                className="block text-sm font-medium text-gray-700"
              >
                Video Title
              </label>
              <input
                id="videoTitle"
                name="videoTitle"
                type="text"
                required
                className="appearance-none rounded-md block w-full px-3 py-2 border border-gray-300 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Enter Video Title"
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
              />
            </div>


            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700"
              >
                Video Description
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                required
                className="appearance-none rounded-md block w-full px-3 py-2 border border-gray-300 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Provide a brief description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>


            <div>
              <label
                htmlFor="videoFile"
                className="block text-sm font-medium text-gray-700"
              >
                Upload Video
              </label>
              <div className="mt-2 flex items-center justify-center w-full">
                <label
                  htmlFor="videoFile"
                  className="cursor-pointer flex flex-col items-center justify-center w-full h-32 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  <FaUpload className="h-10 w-10 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    Click to upload or drag & drop
                  </p>
                  <p className="text-xs text-gray-400">
                    MP4, AVI, MOV, MKV, max 100MB
                  </p>
                  <input
                    id="videoFile"
                    name="videoFile"
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>
              </div>

              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>

            {/* Video Preview */}
            {videoPreview && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                  Video Preview
                </label>
                <video
                  controls
                  src={videoPreview}
                  className="mt-2 w-full rounded-md border border-gray-300"
                ></video>
              </div>
            )}
          </div>


          <div className="pt-4">
            <button
              type="submit"
              disabled={!videoFile}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <FaUpload className="h-5 w-5 text-blue-300 group-hover:text-white" />
              </span>
              Upload Video
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VideoUpload;
