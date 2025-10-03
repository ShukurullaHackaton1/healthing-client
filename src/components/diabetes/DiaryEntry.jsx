import {
  Card,
  Form,
  InputNumber,
  Select,
  TimePicker,
  Button,
  Space,
  Divider,
  Input,
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";
import dayjs from "dayjs";
import {
  GLUCOSE_MEAL_TYPES,
  MEAL_TYPES,
  PHYSICAL_ACTIVITY_INTENSITY,
  SYMPTOM_SEVERITY,
} from "../../utils/constants";

const { TextArea } = Input;

function DiaryEntry({ onSubmit, loading, initialValues }) {
  const [form] = Form.useForm();
  const [glucoseReadings, setGlucoseReadings] = useState(
    initialValues?.glucoseReadings || []
  );
  const [medications, setMedications] = useState(
    initialValues?.medications || []
  );
  const [activities, setActivities] = useState(
    initialValues?.physicalActivity || []
  );
  const [symptoms, setSymptoms] = useState(initialValues?.symptoms || []);

  const addGlucoseReading = () => {
    setGlucoseReadings([
      ...glucoseReadings,
      { time: dayjs(), value: null, mealType: null, notes: "" },
    ]);
  };

  const removeGlucoseReading = (index) => {
    setGlucoseReadings(glucoseReadings.filter((_, i) => i !== index));
  };

  const addMedication = () => {
    setMedications([
      ...medications,
      { name: "", dosage: "", time: dayjs(), taken: false },
    ]);
  };

  const removeMedication = (index) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const addActivity = () => {
    setActivities([
      ...activities,
      { type: "", duration: null, intensity: "moderate", time: dayjs() },
    ]);
  };

  const removeActivity = (index) => {
    setActivities(activities.filter((_, i) => i !== index));
  };

  const addSymptom = () => {
    setSymptoms([...symptoms, { type: "", severity: "mild", time: dayjs() }]);
  };

  const removeSymptom = (index) => {
    setSymptoms(symptoms.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const formattedData = {
        date: values.date || new Date(),
        glucoseReadings: glucoseReadings.map((reading) => ({
          time: reading.time.format("HH:mm"),
          value: reading.value,
          mealType: reading.mealType,
          notes: reading.notes,
        })),
        medications: medications.map((med) => ({
          name: med.name,
          dosage: med.dosage,
          time: med.time.format("HH:mm"),
          taken: med.taken,
        })),
        physicalActivity: activities.map((activity) => ({
          type: activity.type,
          duration: activity.duration,
          intensity: activity.intensity,
          time: activity.time.format("HH:mm"),
        })),
        symptoms: symptoms.map((symptom) => ({
          type: symptom.type,
          severity: symptom.severity,
          time: symptom.time.format("HH:mm"),
        })),
        stressLevel: values.stressLevel,
        sleepHours: values.sleepHours,
        waterIntake: values.waterIntake,
        weight: values.weight,
        bloodPressure:
          values.systolic && values.diastolic
            ? {
                systolic: values.systolic,
                diastolic: values.diastolic,
              }
            : undefined,
        notes: values.notes,
      };

      onSubmit(formattedData);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  return (
    <Form form={form} layout="vertical" initialValues={initialValues}>
      <Card title="Qon shakari ko'rsatkichlari" className="mb-4 card-shadow">
        <Space direction="vertical" className="w-full" size="large">
          {glucoseReadings.map((reading, index) => (
            <div
              key={index}
              className="flex items-end space-x-2 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg"
            >
              <Form.Item label="Vaqt" className="mb-0 flex-1">
                <TimePicker
                  format="HH:mm"
                  value={reading.time}
                  onChange={(time) => {
                    const updated = [...glucoseReadings];
                    updated[index].time = time;
                    setGlucoseReadings(updated);
                  }}
                  className="w-full"
                />
              </Form.Item>

              <Form.Item label="Ko'rsatkich (mg/dL)" className="mb-0 flex-1">
                <InputNumber
                  min={20}
                  max={600}
                  value={reading.value}
                  onChange={(value) => {
                    const updated = [...glucoseReadings];
                    updated[index].value = value;
                    setGlucoseReadings(updated);
                  }}
                  className="w-full"
                />
              </Form.Item>

              <Form.Item label="Ovqat vaqti" className="mb-0 flex-1">
                <Select
                  value={reading.mealType}
                  onChange={(value) => {
                    const updated = [...glucoseReadings];
                    updated[index].mealType = value;
                    setGlucoseReadings(updated);
                  }}
                  className="w-full"
                >
                  <Select.Option value={GLUCOSE_MEAL_TYPES.BEFORE_BREAKFAST}>
                    Nonushtadan oldin
                  </Select.Option>
                  <Select.Option value={GLUCOSE_MEAL_TYPES.AFTER_BREAKFAST}>
                    Nonushtadan keyin
                  </Select.Option>
                  <Select.Option value={GLUCOSE_MEAL_TYPES.BEFORE_LUNCH}>
                    Tushlikdan oldin
                  </Select.Option>
                  <Select.Option value={GLUCOSE_MEAL_TYPES.AFTER_LUNCH}>
                    Tushlikdan keyin
                  </Select.Option>
                  <Select.Option value={GLUCOSE_MEAL_TYPES.BEFORE_DINNER}>
                    Kechki ovqatdan oldin
                  </Select.Option>
                  <Select.Option value={GLUCOSE_MEAL_TYPES.AFTER_DINNER}>
                    Kechki ovqatdan keyin
                  </Select.Option>
                  <Select.Option value={GLUCOSE_MEAL_TYPES.BEDTIME}>
                    Uxlashdan oldin
                  </Select.Option>
                  <Select.Option value={GLUCOSE_MEAL_TYPES.OTHER}>
                    Boshqa
                  </Select.Option>
                </Select>
              </Form.Item>

              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={() => removeGlucoseReading(index)}
              />
            </div>
          ))}

          <Button
            type="dashed"
            icon={<PlusOutlined />}
            onClick={addGlucoseReading}
            block
          >
            Qon shakari o'lchovi qo'shish
          </Button>
        </Space>
      </Card>

      <Card title="Dori-darmonlar" className="mb-4 card-shadow">
        <Space direction="vertical" className="w-full" size="large">
          {medications.map((med, index) => (
            <div
              key={index}
              className="flex items-end space-x-2 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg"
            >
              <Form.Item label="Dori nomi" className="mb-0 flex-1">
                <Input
                  value={med.name}
                  onChange={(e) => {
                    const updated = [...medications];
                    updated[index].name = e.target.value;
                    setMedications(updated);
                  }}
                  placeholder="Masalan: Metformin"
                />
              </Form.Item>

              <Form.Item label="Dozasi" className="mb-0 flex-1">
                <Input
                  value={med.dosage}
                  onChange={(e) => {
                    const updated = [...medications];
                    updated[index].dosage = e.target.value;
                    setMedications(updated);
                  }}
                  placeholder="Masalan: 500mg"
                />
              </Form.Item>

              <Form.Item label="Vaqt" className="mb-0 flex-1">
                <TimePicker
                  format="HH:mm"
                  value={med.time}
                  onChange={(time) => {
                    const updated = [...medications];
                    updated[index].time = time;
                    setMedications(updated);
                  }}
                  className="w-full"
                />
              </Form.Item>

              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={() => removeMedication(index)}
              />
            </div>
          ))}

          <Button
            type="dashed"
            icon={<PlusOutlined />}
            onClick={addMedication}
            block
          >
            Dori qo'shish
          </Button>
        </Space>
      </Card>

      <Card title="Jismoniy faoliyat" className="mb-4 card-shadow">
        <Space direction="vertical" className="w-full" size="large">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="flex items-end space-x-2 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg"
            >
              <Form.Item label="Faoliyat turi" className="mb-0 flex-1">
                <Input
                  value={activity.type}
                  onChange={(e) => {
                    const updated = [...activities];
                    updated[index].type = e.target.value;
                    setActivities(updated);
                  }}
                  placeholder="Masalan: Yurish"
                />
              </Form.Item>

              <Form.Item label="Davomiyligi (daqiqa)" className="mb-0 flex-1">
                <InputNumber
                  min={1}
                  max={300}
                  value={activity.duration}
                  onChange={(value) => {
                    const updated = [...activities];
                    updated[index].duration = value;
                    setActivities(updated);
                  }}
                  className="w-full"
                />
              </Form.Item>

              <Form.Item label="Intensivlik" className="mb-0 flex-1">
                <Select
                  value={activity.intensity}
                  onChange={(value) => {
                    const updated = [...activities];
                    updated[index].intensity = value;
                    setActivities(updated);
                  }}
                  className="w-full"
                >
                  <Select.Option value={PHYSICAL_ACTIVITY_INTENSITY.LIGHT}>
                    Engil
                  </Select.Option>
                  <Select.Option value={PHYSICAL_ACTIVITY_INTENSITY.MODERATE}>
                    O'rtacha
                  </Select.Option>
                  <Select.Option value={PHYSICAL_ACTIVITY_INTENSITY.VIGOROUS}>
                    Kuchli
                  </Select.Option>
                </Select>
              </Form.Item>

              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={() => removeActivity(index)}
              />
            </div>
          ))}

          <Button
            type="dashed"
            icon={<PlusOutlined />}
            onClick={addActivity}
            block
          >
            Faoliyat qo'shish
          </Button>
        </Space>
      </Card>

      <Card title="Qo'shimcha ma'lumotlar" className="mb-4 card-shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item name="stressLevel" label="Stress darajasi (1-10)">
            <InputNumber min={1} max={10} className="w-full" />
          </Form.Item>

          <Form.Item name="sleepHours" label="Uyqu vaqti (soat)">
            <InputNumber min={0} max={24} step={0.5} className="w-full" />
          </Form.Item>

          <Form.Item name="waterIntake" label="Suv iste'moli (litr)">
            <InputNumber min={0} max={10} step={0.1} className="w-full" />
          </Form.Item>

          <Form.Item name="weight" label="Vazn (kg)">
            <InputNumber min={20} max={300} step={0.1} className="w-full" />
          </Form.Item>

          <Form.Item name="systolic" label="Qon bosimi (yuqori)">
            <InputNumber
              min={70}
              max={250}
              className="w-full"
              placeholder="Masalan: 120"
            />
          </Form.Item>

          <Form.Item name="diastolic" label="Qon bosimi (past)">
            <InputNumber
              min={40}
              max={150}
              className="w-full"
              placeholder="Masalan: 80"
            />
          </Form.Item>
        </div>

        <Form.Item name="notes" label="Qo'shimcha eslatmalar">
          <TextArea
            rows={4}
            placeholder="Bugungi kun haqida qo'shimcha ma'lumotlar..."
          />
        </Form.Item>
      </Card>

      <div className="flex justify-end space-x-2">
        <Button size="large">Bekor qilish</Button>
        <Button
          type="primary"
          size="large"
          onClick={handleSubmit}
          loading={loading}
        >
          Saqlash
        </Button>
      </div>
    </Form>
  );
}

export default DiaryEntry;
