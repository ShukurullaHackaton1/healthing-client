import { Button, Card, Row, Col, Statistic } from "antd";
import { useNavigate } from "react-router-dom";
import {
  HeartOutlined,
  SafetyOutlined,
  TeamOutlined,
  RocketOutlined,
} from "@ant-design/icons";
import { useAuth } from "../hooks/useAuth";

function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: <HeartOutlined className="text-5xl text-red-500" />,
      title: "Skrining va Profilaktika",
      description:
        "Kasalliklarni erta aniqlash va oldini olish uchun skrining testlari",
      color: "bg-red-50 dark:bg-red-900/20",
    },
    {
      icon: <SafetyOutlined className="text-5xl text-blue-500" />,
      title: "Diabet Kundaligi",
      description: "Qon shakari va ovqatlanishni nazorat qilish, AI tahlil",
      color: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      icon: <TeamOutlined className="text-5xl text-green-500" />,
      title: "Oilaviy G'amxo'rlik",
      description: "Oila a'zolaringiz salomatligini bir joyda kuzatib boring",
      color: "bg-green-50 dark:bg-green-900/20",
    },
    {
      icon: <RocketOutlined className="text-5xl text-purple-500" />,
      title: "Smart Eslatmalar",
      description: "Dori, tekshiruv va boshqa muhim voqealar haqida eslatmalar",
      color: "bg-purple-50 dark:bg-purple-900/20",
    },
  ];

  const statistics = [
    { title: "Foydalanuvchilar", value: 10000, suffix: "+" },
    { title: "Skrininglar", value: 50000, suffix: "+" },
    { title: "Saqlanган Hayotlar", value: 500, suffix: "+" },
    { title: "Mamnunlik", value: 98, suffix: "%" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-12">
        <section className="text-center mb-16 pt-12">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-primary-600">AiHealthing</span> Platform
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              O'zbekiston Respublikasi Sog'liqni Saqlash Vazirligi tomonidan
              qo'llab-quvvatlanadigan raqamli salomatlik platformasi
            </p>
            <div className="flex justify-center space-x-4">
              {isAuthenticated ? (
                <Button
                  type="primary"
                  size="large"
                  onClick={() => navigate("/dashboard")}
                  className="px-8 py-6 text-lg h-auto"
                >
                  Platformaga o'tish
                </Button>
              ) : (
                <>
                  <Button
                    type="primary"
                    size="large"
                    onClick={() => navigate("/register")}
                    className="px-8 py-6 text-lg h-auto"
                  >
                    Ro'yxatdan o'tish
                  </Button>
                  <Button
                    size="large"
                    onClick={() => navigate("/login")}
                    className="px-8 py-6 text-lg h-auto"
                  >
                    Kirish
                  </Button>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="mb-16">
          <Row gutter={[24, 24]}>
            {features.map((feature, index) => (
              <Col key={index} xs={24} sm={12} lg={6}>
                <Card
                  hoverable
                  className={`${feature.color} h-full card-shadow hover:card-shadow-lg transition-all animate-fade-in`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-center space-y-4 p-4">
                    {feature.icon}
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        <section className="mb-16">
          <Card className="card-shadow-lg bg-white dark:bg-slate-800">
            <Row gutter={[32, 32]}>
              {statistics.map((stat, index) => (
                <Col key={index} xs={12} sm={6}>
                  <Statistic
                    title={<span className="text-lg">{stat.title}</span>}
                    value={stat.value}
                    suffix={stat.suffix}
                    valueStyle={{
                      color: "#0ea5e9",
                      fontSize: "2.5rem",
                      fontWeight: "bold",
                    }}
                  />
                </Col>
              ))}
            </Row>
          </Card>
        </section>

        <section className="mb-16">
          <Card className="card-shadow-lg">
            <h2 className="text-3xl font-bold text-center mb-8">
              Platforma Haqida
            </h2>
            <Row gutter={[24, 24]}>
              <Col xs={24} md={12}>
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-primary-600">
                    Maqsad
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-400">
                    O'zbekiston aholisini sog'lom turmush tarziga yo'naltirish,
                    kasalliklarni erta aniqlash va profilaktika ishlarini
                    yaxshilash.
                  </p>
                  <p className="text-lg text-gray-600 dark:text-gray-400">
                    Buyruq №97 (27.03.2024) talablariga muvofiq ishlab
                    chiqilgan.
                  </p>
                </div>
              </Col>
              <Col xs={24} md={12}>
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-primary-600">
                    Imkoniyatlar
                  </h3>
                  <ul className="space-y-3 text-lg text-gray-600 dark:text-gray-400">
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">✓</span>
                      <span>
                        Yurak-qon tomir, diabet, saraton va sil skrininglari
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">✓</span>
                      <span>AI yordamida ovqat tahlili va qand nazorati</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">✓</span>
                      <span>Oila a'zolari uchun salomatlik monitoringi</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-500 mr-2">✓</span>
                      <span>Gamifikatsiya va motivatsiya tizimi</span>
                    </li>
                  </ul>
                </div>
              </Col>
            </Row>
          </Card>
        </section>

        <section className="text-center">
          <Card className="card-shadow-lg bg-gradient-primary text-white">
            <h2 className="text-3xl font-bold mb-4">
              Bugun Boshlamoqchimisiz?
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Salomatingiz bizning ustuvor vazifamiz. Platformaga qo'shiling!
            </p>
            {!isAuthenticated && (
              <Button
                type="default"
                size="large"
                onClick={() => navigate("/register")}
                className="px-8 py-6 text-lg h-auto"
              >
                Bepul Ro'yxatdan O'tish
              </Button>
            )}
          </Card>
        </section>
      </div>
    </div>
  );
}

export default Home;
