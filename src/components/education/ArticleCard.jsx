import { Card, Tag, Button } from "antd";
import {
  ReadOutlined,
  ClockCircleOutlined,
  EyeOutlined,
} from "@ant-design/icons";

function ArticleCard({ article, onClick }) {
  const getCategoryColor = (category) => {
    const colors = {
      screening: "blue",
      diabetes: "red",
      nutrition: "green",
      exercise: "purple",
      general: "default",
    };
    return colors[category] || "default";
  };

  const getCategoryLabel = (category) => {
    const labels = {
      screening: "Skrining",
      diabetes: "Diabet",
      nutrition: "Ovqatlanish",
      exercise: "Jismoniy mashq",
      general: "Umumiy",
    };
    return labels[category] || category;
  };

  return (
    <Card
      hoverable
      cover={
        article.image ? (
          <img
            alt={article.title}
            src={article.image}
            className="h-48 object-cover"
          />
        ) : (
          <div className="h-48 bg-gradient-primary flex items-center justify-center">
            <ReadOutlined className="text-6xl text-white" />
          </div>
        )
      }
      className="card-shadow hover:card-shadow-lg transition-all"
      onClick={onClick}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Tag color={getCategoryColor(article.category)}>
            {getCategoryLabel(article.category)}
          </Tag>
          <span className="text-sm text-gray-500 flex items-center">
            <ClockCircleOutlined className="mr-1" />
            {article.readTime} min
          </span>
        </div>

        <h3 className="text-lg font-semibold line-clamp-2">{article.title}</h3>

        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">
          {article.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-gray-500 flex items-center">
            <EyeOutlined className="mr-1" />
            {article.views || 0} ko'rishlar
          </span>
          <Button type="link" className="p-0">
            Batafsil →
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default ArticleCard;
