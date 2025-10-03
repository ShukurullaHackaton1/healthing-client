import { useState } from "react";
import { Card, DatePicker, Button, Select, Empty } from "antd";
import { DownloadOutlined, FileTextOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { diabetesService } from "../services/diabetesService";
import { useNotification } from "../hooks/useNotification";
import DiabetesReport from "../components/diabetes/DiabetesReport";

const { RangePicker } = DatePicker;

function Reports() {
  const { showError } = useNotification();
  const [reportType, setReportType] = useState("diabetes");
  const [dateRange, setDateRange] = useState([
    dayjs().subtract(30, "days"),
    dayjs(),
  ]);
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState(null);

  const handleGenerateReport = async () => {
    try {
      setLoading(true);
      const [startDate, endDate] = dateRange;

      if (reportType === "diabetes") {
        const report = await diabetesService.generateReport(
          startDate.format("YYYY-MM-DD"),
          endDate.format("YYYY-MM-DD")
        );
        setReportData(report);
      }
    } catch (error) {
      showError("Xatolik", "Hisobotni yaratishda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Hisobotlar
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Salomatlik hisobotlarini yarating va yuklab oling
        </p>
      </div>

      <Card className="card-shadow">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Hisobot turi
              </label>
              <Select
                value={reportType}
                onChange={setReportType}
                size="large"
                className="w-full"
              >
                <Select.Option value="diabetes">Diabet Kundaligi</Select.Option>
                <Select.Option value="screening">
                  Skrining Hisoboti
                </Select.Option>
                <Select.Option value="overall">Umumiy Hisobot</Select.Option>
              </Select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Davr</label>
              <RangePicker
                value={dateRange}
                onChange={setDateRange}
                format="DD.MM.YYYY"
                size="large"
                className="w-full"
              />
            </div>
          </div>

          <Button
            type="primary"
            size="large"
            icon={<FileTextOutlined />}
            onClick={handleGenerateReport}
            loading={loading}
          >
            Hisobot Yaratish
          </Button>
        </div>
      </Card>

      {reportData ? (
        <DiabetesReport report={reportData} />
      ) : (
        <Card className="card-shadow">
          <Empty
            description="Hisobot yaratish uchun yuqoridagi tugmani bosing"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        </Card>
      )}
    </div>
  );
}

export default Reports;
