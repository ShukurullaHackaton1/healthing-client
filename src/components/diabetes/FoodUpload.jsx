import { Card, Upload, Button, Image, Tag, Progress, Alert, Spin } from "antd";
import {
  UploadOutlined,
  CameraOutlined,
  CheckCircleOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { foodService } from "../../services/foodService";
import { useNotification } from "../../hooks/useNotification";
import { MEAL_TYPES, MEAL_LABELS } from "../../utils/constants";

function FoodUpload({ mealType, diaryId, onUploadSuccess }) {
  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const { showSuccess, showError } = useNotification();

  const handleUpload = async (file) => {
    setUploading(true);
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("foodImage", file);
      formData.append("mealType", mealType);
      if (diaryId) {
        formData.append("diaryId", diaryId);
      }

      const result = await foodService.uploadFood(formData);

      setAnalysis(result.analysis);
      showSuccess(
        "Rasm yuklandi",
        "Ovqat tahlili muvaffaqiyatli amalga oshirildi"
      );

      if (onUploadSuccess) {
        onUploadSuccess(result);
      }
    } catch (error) {
      showError("Xatolik", error.message || "Rasm yuklashda xatolik yuz berdi");
    } finally {
      setUploading(false);
    }
  };

  const uploadProps = {
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/");
      if (!isImage) {
        showError("Xato", "Faqat rasm fayllarini yuklash mumkin");
        return false;
      }

      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        showError("Xato", "Rasm hajmi 10MB dan kichik bo'lishi kerak");
        return false;
      }

      handleUpload(file);
      return false;
    },
    fileList,
    onChange: ({ fileList }) => setFileList(fileList),
    maxCount: 1,
    listType: "picture-card",
    accept: "image/*",
  };

  const getHealthScoreColor = (score) => {
    if (score >= 80) return "#52c41a";
    if (score >= 60) return "#faad14";
    return "#f5222d";
  };

  return (
    <Card
      title={`${MEAL_LABELS[mealType]} rasmi yuklash`}
      className="card-shadow"
      extra={<Tag color="blue">Kuniga 3 marta</Tag>}
    >
      <div className="space-y-4">
        <Alert
          message="Ovqatingiz rasmini yuklang"
          description="Clarifai AI yordamida ovqatdagi qand miqdori avtomatik tahlil qilinadi"
          type="info"
          showIcon
          className="mb-4"
        />

        <Upload {...uploadProps}>
          <div className="flex flex-col items-center justify-center p-6">
            <CameraOutlined className="text-4xl text-primary-500 mb-2" />
            <div className="text-base">Rasm yuklash</div>
            <div className="text-sm text-gray-500 mt-1">yoki rasmga bosing</div>
          </div>
        </Upload>

        {uploading && (
          <div className="text-center py-8">
            <Spin size="large" />
            <p className="mt-4 text-gray-600">Tahlil qilinmoqda...</p>
          </div>
        )}

        {analysis && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <CheckCircleOutlined className="text-green-500 text-xl mr-2" />
                <span className="font-semibold">Tahlil yakunlandi</span>
              </div>
            </div>

            {analysis.foods && analysis.foods.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Aniqlangan ovqatlar:</h4>
                <div className="flex flex-wrap gap-2">
                  {analysis.foods.slice(0, 5).map((food, idx) => (
                    <Tag key={idx} color="blue">
                      {food.name} ({Math.round(food.confidence * 100)}%)
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {analysis.sugarEstimate && (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Taxminiy qand miqdori:</span>
                  <Tag color="orange" className="text-lg">
                    {analysis.sugarEstimate.value} {analysis.sugarEstimate.unit}
                  </Tag>
                </div>
                <Progress
                  percent={Math.min(
                    analysis.sugarEstimate.confidence * 100,
                    100
                  )}
                  strokeColor="#faad14"
                  format={(percent) => `Ishonch: ${Math.round(percent)}%`}
                />
              </div>
            )}

            {analysis.nutritionEstimate && (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Kaloriya
                  </div>
                  <div className="text-xl font-bold">
                    {analysis.nutritionEstimate.calories} kcal
                  </div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Uglevodlar
                  </div>
                  <div className="text-xl font-bold">
                    {analysis.nutritionEstimate.carbohydrates}g
                  </div>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Oqsil
                  </div>
                  <div className="text-xl font-bold">
                    {analysis.nutritionEstimate.protein}g
                  </div>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Yog'
                  </div>
                  <div className="text-xl font-bold">
                    {analysis.nutritionEstimate.fat}g
                  </div>
                </div>
              </div>
            )}

            {analysis.healthScore !== undefined && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Sog'liq ko'rsatkichi:</span>
                  <span
                    className="text-2xl font-bold"
                    style={{ color: getHealthScoreColor(analysis.healthScore) }}
                  >
                    {analysis.healthScore}/100
                  </span>
                </div>
                <Progress
                  percent={analysis.healthScore}
                  strokeColor={getHealthScoreColor(analysis.healthScore)}
                />
              </div>
            )}

            {analysis.warnings && analysis.warnings.length > 0 && (
              <Alert
                message="Ogohlantirishlar"
                description={
                  <ul className="list-disc pl-4">
                    {analysis.warnings.map((warning, idx) => (
                      <li key={idx}>{warning}</li>
                    ))}
                  </ul>
                }
                type="warning"
                showIcon
                icon={<WarningOutlined />}
              />
            )}

            {analysis.suggestions && analysis.suggestions.length > 0 && (
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Tavsiyalar:</h4>
                <ul className="list-disc pl-4 space-y-1">
                  {analysis.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="text-sm">
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

export default FoodUpload;
