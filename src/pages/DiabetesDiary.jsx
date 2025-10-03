import { useState, useEffect } from "react";
import { Tabs, Button, Modal, DatePicker, Row, Col } from "antd";
import {
  PlusOutlined,
  LineChartOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import DiaryEntry from "../components/diabetes/DiaryEntry";
import GlucoseChart from "../components/diabetes/GlucoseChart";
import FoodUpload from "../components/diabetes/FoodUpload";
import MedicationTracker from "../components/diabetes/MedicationTracker";
import DiabetesReport from "../components/diabetes/DiabetesReport";
import { diabetesService } from "../services/diabetesService";
import { useNotification } from "../hooks/useNotification";
import dayjs from "dayjs";

function DiabetesDiary() {
  const { showSuccess, showError } = useNotification();
  const [activeTab, setActiveTab] = useState("today");
  const [entries, setEntries] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [todayEntry, setTodayEntry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [reportData, setReportData] = useState(null);
  const [dateRange, setDateRange] = useState([
    dayjs().subtract(30, "days"),
    dayjs(),
  ]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const today = dayjs().format("YYYY-MM-DD");
      const entriesData = await diabetesService.getEntries({
        startDate: today,
        endDate: today,
      });

      if (entriesData.length > 0) {
        setTodayEntry(entriesData[0]);
      }

      const statsData = await diabetesService.getStatistics(30);
      setStatistics(statsData);

      const allEntries = await diabetesService.getEntries({
        startDate: dayjs().subtract(30, "days").format("YYYY-MM-DD"),
        endDate: dayjs().format("YYYY-MM-DD"),
      });
      setEntries(allEntries);
    } catch (error) {
      showError("Xatolik", "Ma'lumotlarni yuklashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEntry = async (data) => {
    try {
      setLoading(true);
      await diabetesService.createEntry(data);
      showSuccess("Saqlandi", "Kundalik yozuvi saqlandi");
      setShowNewEntry(false);
      fetchData();
    } catch (error) {
      showError("Xatolik", "Yozuvni saqlashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEntry = async (id, data) => {
    try {
      await diabetesService.updateEntry(id, data);
      showSuccess("Yangilandi", "Yozuv yangilandi");
      fetchData();
    } catch (error) {
      showError("Xatolik", "Yozuvni yangilashda xatolik yuz berdi");
    }
  };

  const handleFoodUploadSuccess = (result) => {
    showSuccess("Yuklandi", "Ovqat tahlili yakunlandi");
    fetchData();
  };

  const handleGenerateReport = async () => {
    try {
      setLoading(true);
      const [startDate, endDate] = dateRange;
      const report = await diabetesService.generateReport(
        startDate.format("YYYY-MM-DD"),
        endDate.format("YYYY-MM-DD")
      );
      setReportData(report);
      setShowReport(true);
    } catch (error) {
      showError("Xatolik", "Hisobotni yaratishda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Diabet Kundaligi
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Qon shakari va ovqatlanishni nazorat qiling
          </p>
        </div>
        <div className="flex space-x-2">
          <Button
            icon={<FileTextOutlined />}
            onClick={handleGenerateReport}
            loading={loading}
          >
            Hisobot
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setShowNewEntry(true)}
          >
            Yangi yozuv
          </Button>
        </div>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <Tabs.TabPane tab="Bugun" key="today">
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={16}>
              {todayEntry ? (
                <DiaryEntry
                  initialValues={todayEntry}
                  onSubmit={(data) => handleUpdateEntry(todayEntry._id, data)}
                  loading={loading}
                />
              ) : (
                <DiaryEntry onSubmit={handleCreateEntry} loading={loading} />
              )}
            </Col>

            <Col xs={24} lg={8}>
              <div className="space-y-4">
                <FoodUpload
                  mealType="breakfast"
                  diaryId={todayEntry?._id}
                  onUploadSuccess={handleFoodUploadSuccess}
                />
                <FoodUpload
                  mealType="lunch"
                  diaryId={todayEntry?._id}
                  onUploadSuccess={handleFoodUploadSuccess}
                />
                <FoodUpload
                  mealType="dinner"
                  diaryId={todayEntry?._id}
                  onUploadSuccess={handleFoodUploadSuccess}
                />

                {todayEntry?.medications && (
                  <MedicationTracker
                    medications={todayEntry.medications}
                    onUpdate={(meds) =>
                      handleUpdateEntry(todayEntry._id, { medications: meds })
                    }
                  />
                )}
              </div>
            </Col>
          </Row>
        </Tabs.TabPane>

        <Tabs.TabPane
          tab={
            <span>
              <LineChartOutlined /> Grafiklar
            </span>
          }
          key="charts"
        >
          {statistics && (
            <div className="space-y-6">
              <GlucoseChart data={statistics} period="30d" />

              <Row gutter={[16, 16]}>
                <Col xs={24} md={8}>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg text-center">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Jami yozuvlar
                    </div>
                    <div className="text-3xl font-bold text-blue-600">
                      {statistics.totalEntries}
                    </div>
                  </div>
                </Col>

                <Col xs={24} md={8}>
                  <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg text-center">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      O'rtacha qon shakari
                    </div>
                    <div className="text-3xl font-bold text-green-600">
                      {statistics.averageGlucose} mg/dL
                    </div>
                  </div>
                </Col>

                <Col xs={24} md={8}>
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg text-center">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Trend
                    </div>
                    <div className="text-3xl font-bold text-purple-600">
                      {statistics.trends === "increasing" && "↑ Oshmoqda"}
                      {statistics.trends === "decreasing" && "↓ Kamaymoqda"}
                      {statistics.trends === "stable" && "→ Barqaror"}
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          )}
        </Tabs.TabPane>

        <Tabs.TabPane tab="Tarix" key="history">
          <div className="space-y-4">
            {entries.map((entry) => (
              <div
                key={entry._id}
                className="bg-white dark:bg-slate-800 p-6 rounded-lg card-shadow cursor-pointer hover:card-shadow-lg transition-all"
                onClick={() => {
                  setTodayEntry(entry);
                  setActiveTab("today");
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {dayjs(entry.date).format("DD.MM.YYYY")}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {entry.glucoseReadings?.length || 0} ta o'lchov,{" "}
                      {entry.meals?.length || 0} ta ovqat
                    </p>
                  </div>
                  <div className="text-right">
                    {entry.glucoseReadings &&
                      entry.glucoseReadings.length > 0 && (
                        <div className="text-2xl font-bold text-primary-600">
                          {Math.round(
                            entry.glucoseReadings.reduce(
                              (sum, r) => sum + r.value,
                              0
                            ) / entry.glucoseReadings.length
                          )}{" "}
                          mg/dL
                        </div>
                      )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Tabs.TabPane>
      </Tabs>

      <Modal
        title="Yangi kundalik yozuvi"
        open={showNewEntry}
        onCancel={() => setShowNewEntry(false)}
        footer={null}
        width={1000}
        destroyOnClose
      >
        <DiaryEntry onSubmit={handleCreateEntry} loading={loading} />
      </Modal>

      <Modal
        title="Hisobot yaratish"
        open={showReport && !reportData}
        onCancel={() => setShowReport(false)}
        onOk={handleGenerateReport}
        confirmLoading={loading}
      >
        <div className="space-y-4">
          <p>Hisobot uchun davr tanlang:</p>
          <DatePicker.RangePicker
            value={dateRange}
            onChange={setDateRange}
            format="DD.MM.YYYY"
            className="w-full"
          />
        </div>
      </Modal>

      <Modal
        title="Diabet Hisoboti"
        open={showReport && reportData}
        onCancel={() => {
          setShowReport(false);
          setReportData(null);
        }}
        footer={null}
        width={1200}
        destroyOnClose
      >
        <DiabetesReport report={reportData} />
      </Modal>
    </div>
  );
}

export default DiabetesDiary;
