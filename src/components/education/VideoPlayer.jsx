import { Card } from "antd";
import { PlayCircleOutlined } from "@ant-design/icons";

function VideoPlayer({ video, onPlay }) {
  return (
    <Card
      hoverable
      cover={
        <div className="relative">
          <img
            alt={video.title}
            src={video.thumbnail}
            className="h-56 w-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
            <PlayCircleOutlined className="text-6xl text-white opacity-80 hover:opacity-100 transition-opacity" />
          </div>
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 px-2 py-1 rounded text-white text-sm">
            {video.duration}
          </div>
        </div>
      }
      className="card-shadow hover:card-shadow-lg transition-all"
      onClick={() => onPlay(video)}
    >
      <div className="space-y-2">
        <h3 className="text-base font-semibold line-clamp-2">{video.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {video.description}
        </p>
      </div>
    </Card>
  );
}

export default VideoPlayer;
