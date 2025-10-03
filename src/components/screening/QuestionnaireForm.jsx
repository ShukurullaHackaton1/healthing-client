import {
  Form,
  Radio,
  Select,
  Input,
  Button,
  Card,
  Steps,
  Progress,
} from "antd";
import { useState } from "react";
import { SCREENING_TYPES } from "../../utils/constants";

const { TextArea } = Input;

function QuestionnaireForm({ type, onSubmit, onCancel }) {
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);

  const getQuestions = () => {
    switch (type) {
      case SCREENING_TYPES.CARDIOVASCULAR:
        return [
          {
            name: "smoking",
            label: "Siz chekasizmi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
              { label: "Ilgari chekar edim", value: "former" },
            ],
          },
          {
            name: "highBloodPressure",
            label: "Qon bosimingiz yuqorimi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
              { label: "Bilmayman", value: "unknown" },
            ],
          },
          {
            name: "diabetes",
            label: "Qandli diabet kasalligingiz bormi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "familyHistory",
            label: "Oilangizda yurak-qon tomir kasalliklari bo'lganmi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
              { label: "Bilmayman", value: "unknown" },
            ],
          },
          {
            name: "physicalActivity",
            label: "Jismoniy faoliyatingiz darajasi",
            type: "select",
            options: [
              { label: "Kam harakatli", value: "sedentary" },
              { label: "O'rtacha faol", value: "moderate" },
              { label: "Juda faol", value: "active" },
            ],
          },
        ];

      case SCREENING_TYPES.DIABETES:
        return [
          {
            name: "familyHistory",
            label: "Oilangizda diabet kasalligi bo'lganmi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "overweight",
            label: "Ortiqcha vazningiz bormi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "physicalActivity",
            label: "Jismoniy faoliyatingiz",
            type: "select",
            options: [
              { label: "Kam harakatli", value: "sedentary" },
              { label: "O'rtacha", value: "moderate" },
              { label: "Faol", value: "active" },
            ],
          },
          {
            name: "highBloodPressure",
            label: "Qon bosimi yuqorimi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "symptoms",
            label:
              "Quyidagi alomatlardan birortasi bormi? (Tez-tez chanqash, ko'p siyish)",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
        ];

      case SCREENING_TYPES.CERVICAL_CANCER:
        return [
          {
            name: "previousScreening",
            label: "Ilgari skrining o'tkazganmisiz?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "symptoms",
            label: "Noodatiy alomatlar bormi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "familyHistory",
            label: "Oilada saraton kasalligi bo'lganmi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
        ];

      case SCREENING_TYPES.BREAST_CANCER:
        return [
          {
            name: "familyHistory",
            label: "Oilada ko'krak bezi saratoni bo'lganmi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "symptoms",
            label: "Ko'krakda o'zgarishlar sezdingizmi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "previousScreening",
            label: "Ilgari mammografiya o'tkazganmisiz?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
        ];

      case SCREENING_TYPES.TUBERCULOSIS:
        return [
          {
            name: "chronicDisease",
            label: "Surunkali kasalligingiz bormi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "symptoms",
            label: "Yo'tal, terlash, vazn yo'qotish kabi alomatlar bormi?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
          {
            name: "contact",
            label: "Sil bilan kasallangan odam bilan aloqada bo'lganmisiz?",
            type: "radio",
            options: [
              { label: "Ha", value: "yes" },
              { label: "Yo'q", value: "no" },
            ],
          },
        ];

      default:
        return [];
    }
  };

  const questions = getQuestions();
  const questionsPerStep = 2;
  const totalSteps = Math.ceil(questions.length / questionsPerStep);
  const currentQuestions = questions.slice(
    currentStep * questionsPerStep,
    (currentStep + 1) * questionsPerStep
  );

  const handleNext = async () => {
    try {
      const values = await form.validateFields(
        currentQuestions.map((q) => q.name)
      );

      if (currentStep < totalSteps - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        const allValues = form.getFieldsValue();
        const answersMap = new Map(Object.entries(allValues));
        onSubmit({ type, answers: answersMap });
      }
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <Card className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Steps current={currentStep} size="small">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <Steps.Step key={index} />
          ))}
        </Steps>
        <Progress percent={progress} showInfo={false} className="mt-4" />
      </div>

      <Form form={form} layout="vertical" className="space-y-6">
        {currentQuestions.map((question) => (
          <Form.Item
            key={question.name}
            name={question.name}
            label={
              <span className="text-base font-medium">{question.label}</span>
            }
            rules={[{ required: true, message: "Iltimos javob tanlang" }]}
          >
            {question.type === "radio" ? (
              <Radio.Group className="w-full">
                <div className="space-y-3">
                  {question.options.map((option) => (
                    <Radio
                      key={option.value}
                      value={option.value}
                      className="block"
                    >
                      <span className="text-base">{option.label}</span>
                    </Radio>
                  ))}
                </div>
              </Radio.Group>
            ) : question.type === "select" ? (
              <Select size="large" placeholder="Tanlang">
                {question.options.map((option) => (
                  <Select.Option key={option.value} value={option.value}>
                    {option.label}
                  </Select.Option>
                ))}
              </Select>
            ) : (
              <TextArea rows={4} placeholder="Javobingizni kiriting" />
            )}
          </Form.Item>
        ))}
      </Form>

      <div className="flex justify-between mt-8">
        <div>
          {currentStep > 0 && <Button onClick={handleBack}>Orqaga</Button>}
        </div>
        <div className="space-x-2">
          <Button onClick={onCancel}>Bekor qilish</Button>
          <Button type="primary" onClick={handleNext}>
            {currentStep < totalSteps - 1 ? "Keyingisi" : "Yakunlash"}
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default QuestionnaireForm;
