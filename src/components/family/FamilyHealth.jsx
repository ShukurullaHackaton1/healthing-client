import { Card, Progress, Tag, List, Empty, Divider } from "antd";
import {
  HeartOutlined,
  WarningOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { formatDate } from "../../utils/helpers";

function FamilyHealth({ member, screenings }) {
  if (!member) {
    return (
      <Card className="card-shadow">
        <Empty description="Ma'lumot topilmadi" />
      </Card>
    );
  }

  const latestScreenings = screenings?.reduce((acc, screening) => {
    if (
      !acc[screening.type] ||
      new Date(screening.createdAt) > new Date(acc[screening.type].createdAt)
    ) {
      acc[screening.type] = screening;
    }
    return acc;
  }, {});

  const getRiskIcon = (level) => {
    switch (level) {
      case "low":
        return <CheckCircleOutlined className="text-green-500" />;
      case "medium":
        return <WarningOutlined className="text-yellow-500" />;
      case "high":
        return <WarningOutlined className="text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <Card
        title={`${member.name} - Salomatlik ma'lumotlari`}
        className="card-shadow"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <HeartOutlined className="text-3xl text-blue-500 mb-2" />
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Holat
            </div>
            <div className="text-lg font-semibold">
              {member.hasDiabetes ? "Diabet bilan" : "Sog'lom"}
            </div>
          </div>

          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <CheckCircleOutlined className="text-3xl text-green-500 mb-2" />
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Skrininglar
            </div>
            <div className="text-lg font-semibold">
              {screenings?.length || 0}
            </div>
          </div>

          <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <WarningOutlined className="text-3xl text-purple-500 mb-2" />
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Xavflar
            </div>
            <div className="text-lg font-semibold">
              {
                Object.values(latestScreenings || {}).filter(
                  (s) => s.riskLevel === "high"
                ).length
              }
            </div>
          </div>
        </div>

        {member.chronicDiseases && member.chronicDiseases.length > 0 && (
          <>
            <Divider orientation="left">Surunkali kasalliklar</Divider>
            <div className="flex flex-wrap gap-2 mb-6">
              {member.chronicDiseases.map((disease, idx) => (
                <Tag key={idx} color="orange" className="text-sm">
                  {disease}
                </Tag>
              ))}
            </div>
          </>
        )}

        {latestScreenings && Object.keys(latestScreenings).length > 0 && (
          <>
            <Divider orientation="left">Oxirgi skrining natijalari</Divider>
            <List
              dataSource={Object.values(latestScreenings)}
              renderItem={(screening) => (
                <List.Item className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <List.Item.Meta
                    avatar={getRiskIcon(screening.riskLevel)}
                    title={
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{screening.type}</span>
                        <Tag
                          color={
                            screening.riskLevel === "high"
                              ? "red"
                              : screening.riskLevel === "medium"
                              ? "yellow"
                              : "green"
                          }
                        >
                          {screening.riskLevel === "high"
                            ? "Yuqori"
                            : screening.riskLevel === "medium"
                            ? "O'rtacha"
                            : "Past"}{" "}
                          xavf
                        </Tag>
                      </div>
                    }
                    description={
                      <div className="space-y-2">
                        <div>
                          <span className="text-sm text-gray-500">
                            Sana: {formatDate(screening.createdAt)}
                          </span>
                        </div>
                        <Progress
                          percent={screening.riskScore}
                          strokeColor={
                            screening.riskLevel === "high"
                              ? "#f5222d"
                              : screening.riskLevel === "medium"
                              ? "#faad14"
                              : "#52c41a"
                          }
                          showInfo={false}
                        />
                        {screening.recommendations &&
                          screening.recommendations.length > 0 && (
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              Tavsiya: {screening.recommendations[0]}
                            </div>
                          )}
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </>
        )}
      </Card>
    </div>
  );
}

export default FamilyHealth;
