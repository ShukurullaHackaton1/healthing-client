import { Card, Button, Descriptions, Divider, Tag, Table } from "antd";
import { DownloadOutlined, PrinterOutlined } from "@ant-design/icons";
import {
  formatDate,
  getGlucoseColor,
  getGlucoseLabel,
} from "../../utils/helpers";

function DiabetesReport({ report }) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const reportContent = JSON.stringify(report, null, 2);
    const blob = new Blob([reportContent], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `diabet-hisobot-${formatDate(new Date())}.json`;
    link.click();
  };

  const glucoseColumns = [
    {
      title: "Sana",
      dataIndex: "date",
      key: "date",
      render: (date) => formatDate(date),
    },
    {
      title: "Vaqt",
      dataIndex: "time",
      key: "time",
    },
    {
      title: "Ko'rsatkich",
      dataIndex: "value",
      key: "value",
      render: (value) => (
        <Tag color={getGlucoseColor(value)}>{value} mg/dL</Tag>
      ),
    },
    {
      title: "Holat",
      dataIndex: "value",
      key: "status",
      render: (value) => getGlucoseLabel(value),
    },
  ];

  const glucoseData =
    report.dailyEntries
      ?.flatMap((entry) =>
        entry.glucoseReadings?.map((reading) => ({
          date: entry.date,
          time: reading.time,
          value: reading.value,
          mealType: reading.mealType,
        }))
      )
      .filter(Boolean) || [];

  return (
    <div className="max-w-5xl mx-auto space-y-6 print:space-y-4">
      <Card
        title="Diabet Kundaligi Hisoboti"
        className="card-shadow"
        extra={
          <div className="space-x-2 print:hidden">
            <Button icon={<PrinterOutlined />} onClick={handlePrint}>
              Chop etish
            </Button>
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              onClick={handleDownload}
            >
              Yuklab olish
            </Button>
          </div>
        }
      >
        <Descriptions bordered column={2}>
          <Descriptions.Item label="Bemor">
            {report.patient?.name}
          </Descriptions.Item>
          <Descriptions.Item label="Yoshi">
            {report.patient?.age} yosh
          </Descriptions.Item>
          <Descriptions.Item label="Jinsi">
            {report.patient?.gender === "male" ? "Erkak" : "Ayol"}
          </Descriptions.Item>
          <Descriptions.Item label="Davr">
            {formatDate(report.period?.start)} -{" "}
            {formatDate(report.period?.end)}
          </Descriptions.Item>
        </Descriptions>

        <Divider>Xulosa</Divider>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {report.summary?.totalDays}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Kunlar soni
            </div>
          </div>

          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {report.summary?.averageGlucose}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              O'rtacha qon shakari
            </div>
          </div>

          <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {report.summary?.lowestGlucose}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Eng past
            </div>
          </div>

          <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">
              {report.summary?.highestGlucose}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Eng yuqori
            </div>
          </div>
        </div>

        {report.summary?.timeInRange && (
          <>
            <Divider>Maqsad chegarasida vaqt</Divider>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {report.summary.timeInRange.low}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Past (&lt;70)
                </div>
              </div>

              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {report.summary.timeInRange.target}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Maqsad (70-180)
                </div>
              </div>

              <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {report.summary.timeInRange.high}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Yuqori (&gt;180)
                </div>
              </div>
            </div>
          </>
        )}

        <Divider>Qon shakari o'lchovlari</Divider>

        <Table
          columns={glucoseColumns}
          dataSource={glucoseData}
          pagination={{ pageSize: 10 }}
          className="mb-6"
        />

        {report.recommendations && report.recommendations.length > 0 && (
          <>
            <Divider>Tavsiyalar</Divider>
            <div className="space-y-2">
              {report.recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="flex items-start p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg"
                >
                  <span className="text-blue-600 mr-2">•</span>
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <Divider />

        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
          <p>
            Hisobot yaratilgan: {formatDate(new Date(), "DD.MM.YYYY HH:mm")}
          </p>
          <p>
            Bu hisobot faqat ma'lumot uchun. Davolash rejasini o'zgartirish
            uchun shifokoringizga murojaat qiling.
          </p>
        </div>
      </Card>
    </div>
  );
}

export default DiabetesReport;
