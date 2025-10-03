import { Card, Progress, Tag, Button, Divider, Alert } from "antd";
import {
  CheckCircleOutlined,
  WarningOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { RISK_COLORS, SCREENING_LABELS } from "../../utils/constants";
import { formatDate } from "../../utils/helpers";

function RiskAssessment({ screening }) {
  const navigate = useNavigate();

  const getRiskIcon = () => {
    switch (screening.riskLevel) {
      case "low":
        return <CheckCircleOutlined className="text-4xl text-green-500" />;
      case "medium":
        return <InfoCircleOutlined className="text-4xl text-yellow-500" />;
      case "high":
        return <WarningOutlined className="text-4xl text-red-500" />;
      default:
        return null;
    }
  };

  const getRiskTitle = () => {
    switch (screening.riskLevel) {
      case "low":
        return "Past xavf darajasi";
      case "medium":
        return "O'rtacha xavf darajasi";
      case "high":
        return "Yuqori xavf darajasi";
      default:
        return "";
    }
  };

  const getRiskMessage = () => {
    switch (screening.riskLevel) {
      case "low":
        return "Sizning xavf darajangiz past. Sog'lom turmush tarzini davom ettiring.";
      case "medium":
        return "Sizning xavf darajangiz o'rtacha. Tavsiyalarga amal qiling va muntazam tekshirilaverib turing.";
      case "high":
        return "Sizning xavf darajangiz yuqori. Zudlik bilan shifokorga murojaat qiling.";
      default:
        return "";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="text-center">
        <div className="flex flex-col items-center space-y-4">
          {getRiskIcon()}
          <h2 className="text-2xl font-bold">{getRiskTitle()}</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {getRiskMessage()}
          </p>
        </div>

        <Divider />

        <div className="max-w-md mx-auto">
          <div className="flex justify-between mb-2">
            <span className="font-medium">Xavf ko\'rsatkichi</span>
            <Tag color={RISK_COLORS[screening.riskLevel]}>
              {screening.riskScore} ball
            </Tag>
          </div>
          <Progress
            percent={screening.riskScore}
            strokeColor={RISK_COLORS[screening.riskLevel]}
            strokeWidth={12}
          />
        </div>
      </Card>

      {screening.recommendations && screening.recommendations.length > 0 && (
        <Card title="Tavsiyalar" className="card-shadow">
          <div className="space-y-3">
            {screening.recommendations.map((recommendation, index) => (
              <Alert
                key={index}
                message={recommendation}
                type={
                  screening.riskLevel === "high"
                    ? "error"
                    : screening.riskLevel === "medium"
                    ? "warning"
                    : "info"
                }
                showIcon
              />
            ))}
          </div>
        </Card>
      )}

      <Card title="Keyingi tekshiruv" className="card-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Keyingi {SCREENING_LABELS[screening.type]} uchun tavsiya etilgan
              sana:
            </p>
            <p className="text-xl font-semibold text-primary-600">
              {formatDate(screening.nextScreeningDate)}
            </p>
          </div>
          <Button
            type="primary"
            size="large"
            onClick={() => navigate("/reminders")}
          >
            Eslatma qo'shish
          </Button>
        </div>
      </Card>

      <Card className="card-shadow">
        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
          <p>• Ushbu natijalar faqat dastlabki baholash uchun.</p>
          <p>• Aniq tashxis qo'yish uchun shifokorga murojaat qiling.</p>
          <p>
            • O'zbekiston Respublikasi Sog'liqni Saqlash Vazirligi №97-buyrug'i
            (27.03.2024) talablariga muvofiq.
          </p>
        </div>
      </Card>

      <div className="flex justify-center space-x-4">
        <Button size="large" onClick={() => navigate("/dashboard")}>
          Bosh sahifaga
        </Button>
        <Button
          type="primary"
          size="large"
          onClick={() => navigate("/screening")}
        >
          Boshqa skrining
        </Button>
      </div>
    </div>
  );
}

export default RiskAssessment;
