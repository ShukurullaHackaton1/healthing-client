import {
  Row,
  Col,
  Card,
  Statistic,
  Progress,
  Button,
  Calendar,
  Badge,
  Empty,
} from "antd";
import {
  TrophyOutlined,
  FireOutlined,
  HeartOutlined,
  RocketOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import { screeningService } from "../services/screeningService";
import { diabetesService } from "../services/diabetesService";
import dayjs from "dayjs";

function Dashboard() {
  const navigate = useNavigate();
  const { user, hasDiabetes } = useAuth();
  const [screenings, setScreenings] = useState([]);
  const [diabetesStats, setDiabetesStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const screeningsData = await screeningService.getScreenings();
      setScreenings(screeningsData);

      if (hasDiabetes) {
        const stats = await diabetesService.getStatistics(7);
        setDiabetesStats(stats);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      title: "Skrining",
      description: "Salomatlikni tekshirish",
      icon: <HeartOutlined className="text-3xl" />,
      color: "bg-red-50 dark:bg-red-900/20",
      iconColor: "text-red-500",
      path: "/screening",
    },
    hasDiabetes && {
      title: "Diabet Kundaligi",
      description: "Bugungi yozuv",
      icon: <FireOutlined className="text-3xl" />,
      color: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-blue-500",
      path: "/diabetes",
    },
    {
      title: "Eslatmalar",
      description: "Yangi eslatma",
      icon: <RocketOutlined className="text-3xl" />,
      color: "bg-purple-50 dark:bg-purple-900/20",
      iconColor: "text-purple-500",
      path: "/reminders",
    },
  ].filter(Boolean);

  const getListData = (value) => {
    const reminders = [];
    if (value.date() === 15) {
      reminders.push({ type: "warning", content: "Skrining tekshiruvi" });
    }
    return reminders;
  };

  const dateCellRender = (value) => {
    const listData = getListData(value);
    return (
      <ul className="events">
        {listData.map((item, index) => (
          <li key={index}>
            <Badge status={item.type} text={item.content} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Xush kelibsiz, {user?.firstName}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Bugun salomatingizga g'amxo'rlik qilish vaqti
          </p>
        </div>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-800/30 border-0">
            <Statistic
              title={
                <span className="text-gray-700 dark:text-gray-300">Level</span>
              }
              value={user?.gamification?.level || 1}
              prefix={<TrophyOutlined className="text-yellow-500" />}
              valueStyle={{ color: "#eab308", fontWeight: "bold" }}
            />
            <Progress
              percent={(user?.gamification?.points || 0) % 100}
              strokeColor="#eab308"
              showInfo={false}
              className="mt-2"
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 border-0">
            <Statistic
              title={
                <span className="text-gray-700 dark:text-gray-300">Ball</span>
              }
              value={user?.gamification?.points || 0}
              prefix={<FireOutlined className="text-blue-500" />}
              valueStyle={{ color: "#3b82f6", fontWeight: "bold" }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 border-0">
            <Statistic
              title={
                <span className="text-gray-700 dark:text-gray-300">
                  Ketma-ketlik
                </span>
              }
              value={user?.gamification?.streak || 0}
              suffix="kun"
              valueStyle={{ color: "#22c55e", fontWeight: "bold" }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className="card-shadow bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 border-0">
            <Statistic
              title={
                <span className="text-gray-700 dark:text-gray-300">
                  Nishonlar
                </span>
              }
              value={user?.gamification?.badges?.length || 0}
              valueStyle={{ color: "#a855f7", fontWeight: "bold" }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Tezkor harakatlar" className="card-shadow">
            <Row gutter={[16, 16]}>
              {quickActions.map((action, index) => (
                <Col key={index} xs={24} sm={8}>
                  <Card
                    hoverable
                    className={`${action.color} h-full border-0`}
                    onClick={() => navigate(action.path)}
                  >
                    <div className="flex flex-col items-center text-center space-y-3 p-4">
                      <div className={action.iconColor}>{action.icon}</div>
                      <h3 className="text-lg font-semibold">{action.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {action.description}
                      </p>
                      <Button type="link" icon={<ArrowRightOutlined />}>
                        Boshlash
                      </Button>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>

          {hasDiabetes && diabetesStats && (
            <Card
              title="Oxirgi 7 kunlik diabet statistikasi"
              className="card-shadow mt-4"
            >
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={8}>
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {diabetesStats.averageGlucose}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      O'rtacha qon shakari
                    </div>
                  </div>
                </Col>
                <Col xs={24} sm={8}>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {diabetesStats.timeInRange?.target || 0}%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Maqsad chegarasida
                    </div>
                  </div>
                </Col>
                <Col xs={24} sm={8}>
                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {diabetesStats.totalEntries}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Yozuvlar
                    </div>
                  </div>
                </Col>
              </Row>
              <Button
                type="link"
                onClick={() => navigate("/diabetes")}
                className="mt-4"
              >
                Batafsil ko'rish →
              </Button>
            </Card>
          )}
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Kalendar" className="card-shadow">
            <Calendar fullscreen={false} dateCellRender={dateCellRender} />
          </Card>

          {user?.gamification?.badges &&
            user.gamification.badges.length > 0 && (
              <Card title="Nishonlarim" className="card-shadow mt-4">
                <div className="flex flex-wrap gap-3">
                  {user.gamification.badges.map((badge, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg"
                    >
                      <span className="text-3xl mb-1">🏆</span>
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
        </Col>
      </Row>
    </div>
  );
}

export default Dashboard;
