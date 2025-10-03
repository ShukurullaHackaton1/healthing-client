import { useState, useEffect } from "react";
import { Row, Col, Button, Tabs, Spin } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import ScreeningCard from "../components/screening/ScreeningCard";
import QuestionnaireForm from "../components/screening/QuestionnaireForm";
import RiskAssessment from "../components/screening/RiskAssessment";
import ScreeningHistory from "../components/screening/ScreeningHistory";
import { screeningService } from "../services/screeningService";
import { useAuth } from "../hooks/useAuth";
import { useNotification } from "../hooks/useNotification";
import { SCREENING_TYPES, SCREENING_LABELS } from "../utils/constants";

function Screening() {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [activeTab, setActiveTab] = useState("available");
  const [screenings, setScreenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentScreening, setCurrentScreening] = useState(null);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchScreenings();
  }, []);

  const fetchScreenings = async () => {
    try {
      setLoading(true);
      const data = await screeningService.getScreenings();
      setScreenings(data);
    } catch (error) {
      showError("Xatolik", "Ma'lumotlarni yuklashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const getAvailableScreenings = () => {
    const age = user?.getAge ? user.getAge() : 0;
    const gender = user?.gender;

    const available = [];

    if (age >= 40) {
      available.push({
        type: SCREENING_TYPES.CARDIOVASCULAR,
        description: "40 yosh va undan katta yoshdagilar uchun",
        lastScreening: screenings.find(
          (s) => s.type === SCREENING_TYPES.CARDIOVASCULAR
        ),
      });
      available.push({
        type: SCREENING_TYPES.DIABETES,
        description: "40 yosh va undan katta yoshdagilar uchun",
        lastScreening: screenings.find(
          (s) => s.type === SCREENING_TYPES.DIABETES
        ),
      });
    }

    if (gender === "female" && age >= 35 && age <= 55) {
      available.push({
        type: SCREENING_TYPES.CERVICAL_CANCER,
        description: "35-55 yosh oralig'idagi ayollar uchun",
        lastScreening: screenings.find(
          (s) => s.type === SCREENING_TYPES.CERVICAL_CANCER
        ),
      });
    }

    if (gender === "female" && age >= 45 && age <= 65) {
      available.push({
        type: SCREENING_TYPES.BREAST_CANCER,
        description: "45-65 yosh oralig'idagi ayollar uchun",
        lastScreening: screenings.find(
          (s) => s.type === SCREENING_TYPES.BREAST_CANCER
        ),
      });
    }

    if (user?.chronicDiseases && user.chronicDiseases.length > 0) {
      available.push({
        type: SCREENING_TYPES.TUBERCULOSIS,
        description: "Surunkali kasalligi bo'lgan bemorlar uchun",
        lastScreening: screenings.find(
          (s) => s.type === SCREENING_TYPES.TUBERCULOSIS
        ),
      });
    }

    return available;
  };

  const handleStartScreening = (type) => {
    setCurrentScreening(type);
    setShowQuestionnaire(true);
  };

  const handleSubmitQuestionnaire = async (data) => {
    try {
      const result = await screeningService.createScreening(data);
      setResult(result);
      setShowQuestionnaire(false);
      setShowResult(true);
      showSuccess("Muvaffaqiyatli", "Skrining yakunlandi");
      fetchScreenings();
    } catch (error) {
      showError("Xatolik", "Skriningni saqlashda xatolik yuz berdi");
    }
  };

  const handleCancelQuestionnaire = () => {
    setShowQuestionnaire(false);
    setCurrentScreening(null);
  };

  const handleBackToList = () => {
    setShowResult(false);
    setResult(null);
    setCurrentScreening(null);
  };

  if (showQuestionnaire) {
    return (
      <div>
        <Button onClick={handleCancelQuestionnaire} className="mb-4">
          ← Orqaga
        </Button>
        <QuestionnaireForm
          type={currentScreening}
          onSubmit={handleSubmitQuestionnaire}
          onCancel={handleCancelQuestionnaire}
        />
      </div>
    );
  }

  if (showResult) {
    return (
      <div>
        <Button onClick={handleBackToList} className="mb-4">
          ← Skrininglar ro'yxatiga
        </Button>
        <RiskAssessment screening={result} />
      </div>
    );
  }

  const availableScreenings = getAvailableScreenings();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Skrining
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Kasalliklarni erta aniqlash va profilaktika
          </p>
        </div>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <Tabs.TabPane tab="Mavjud skrininglar" key="available">
          {loading ? (
            <div className="text-center py-12">
              <Spin size="large" />
            </div>
          ) : (
            <Row gutter={[16, 16]}>
              {availableScreenings.map((screening) => (
                <Col key={screening.type} xs={24} md={12} xl={8}>
                  <ScreeningCard
                    screening={screening}
                    onStart={handleStartScreening}
                  />
                </Col>
              ))}
            </Row>
          )}
        </Tabs.TabPane>

        <Tabs.TabPane tab="Tarix" key="history">
          <ScreeningHistory screenings={screenings} loading={loading} />
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
}

export default Screening;
