import { Card, Tag, Button, Progress } from "antd";
import {
  CheckCircleOutlined,
  WarningOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { SCREENING_LABELS, RISK_COLORS } from "../../utils/constants";
import { formatDate } from "../../utils/helpers";

function ScreeningCard({ screening, onStart }) {
  const navigate = useNavigate();

  const getRiskIcon = (level) => {
    switch (level) {
      case "low":
        return <CheckCircleOutlined className="text-green-500" />;
      case "medium":
        return <ClockCircleOutlined className="text-yellow-500" />;
      case "high":
        return <WarningOutlined className="text-red-500" />;
      default:
        return null;
    }
  };

  const getRiskLabel = (level) => {
    switch (level) {
      case "low":
        return "Past xavf";
      case "medium":
        return "O'rtacha xavf";
      case "high":
        return "Yuqori xavf";
      default:
        return "";
    }
  };

  if (!screening.lastScreening) {
    return (
      <Card
        hoverable
        className="card-shadow hover:card-shadow-lg transition-all"
        onClick={() => onStart(screening.type)}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-2">
              {SCREENING_LABELS[screening.type]}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {screening.description}
            </p>
            <div className="mt-3">
              <Tag color="blue">Yangi skrining</Tag>
            </div>
          </div>
          <Button type="primary" size="large">
            Boshlash
          </Button>
        </div>
      </Card>
    );
  }

  const { lastScreening } = screening;

  return (
    <Card hoverable className="card-shadow hover:card-shadow-lg transition-all">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold">
              {SCREENING_LABELS[screening.type]}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Oxirgi tekshiruv: {formatDate(lastScreening.createdAt)}
            </p>
          </div>
          {getRiskIcon(lastScreening.riskLevel)}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Xavf darajasi
            </span>
            <Tag color={RISK_COLORS[lastScreening.riskLevel]}>
              {getRiskLabel(lastScreening.riskLevel)}
            </Tag>
          </div>
          <Progress
            percent={lastScreening.riskScore}
            strokeColor={RISK_COLORS[lastScreening.riskLevel]}
            showInfo={false}
          />
        </div>

        {lastScreening.recommendations &&
          lastScreening.recommendations.length > 0 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
                Tavsiyalar:
              </p>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                {lastScreening.recommendations.slice(0, 2).map((rec, idx) => (
                  <li key={idx}>• {rec}</li>
                ))}
              </ul>
            </div>
          )}

        <div className="flex space-x-2">
          <Button
            type="default"
            onClick={() => navigate(`/screening/${lastScreening._id}`)}
            className="flex-1"
          >
            Batafsil
          </Button>
          <Button
            type="primary"
            onClick={() => onStart(screening.type)}
            className="flex-1"
          >
            Qayta tekshirish
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default ScreeningCard;
