import {
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Radio,
  Checkbox,
  TimePicker,
} from "antd";
import { REMINDER_TYPES, REMINDER_FREQUENCIES } from "../../utils/constants";
import dayjs from "dayjs";

const { TextArea } = Input;

function ReminderForm({ visible, onCancel, onSubmit, initialValues, loading }) {
  const [form] = Form.useForm();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const formattedValues = {
        ...values,
        scheduledTime: values.scheduledTime.toDate(),
      };

      onSubmit(formattedValues);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const reminderTypes = [
    { label: "Skrining", value: REMINDER_TYPES.SCREENING, icon: "🏥" },
    {
      label: "Dori qabul qilish",
      value: REMINDER_TYPES.MEDICATION,
      icon: "💊",
    },
    {
      label: "Qon shakari tekshiruvi",
      value: REMINDER_TYPES.GLUCOSE_CHECK,
      icon: "🩸",
    },
    { label: "Ovqat vaqti", value: REMINDER_TYPES.MEAL, icon: "🍽️" },
    { label: "Jismoniy mashq", value: REMINDER_TYPES.EXERCISE, icon: "🏃" },
    {
      label: "Shifokor qabuli",
      value: REMINDER_TYPES.DOCTOR_APPOINTMENT,
      icon: "👨‍⚕️",
    },
    { label: "Shaxsiy", value: REMINDER_TYPES.CUSTOM, icon: "📌" },
  ];

  const frequencies = [
    { label: "Bir marta", value: REMINDER_FREQUENCIES.ONCE },
    { label: "Har kuni", value: REMINDER_FREQUENCIES.DAILY },
    { label: "Har hafta", value: REMINDER_FREQUENCIES.WEEKLY },
    { label: "Har oy", value: REMINDER_FREQUENCIES.MONTHLY },
    { label: "Har yil", value: REMINDER_FREQUENCIES.YEARLY },
  ];

  const daysOfWeek = [
    { label: "Dushanba", value: 1 },
    { label: "Seshanba", value: 2 },
    { label: "Chorshanba", value: 3 },
    { label: "Payshanba", value: 4 },
    { label: "Juma", value: 5 },
    { label: "Shanba", value: 6 },
    { label: "Yakshanba", value: 0 },
  ];

  return (
    <Modal
      title={initialValues ? "Eslatmani tahrirlash" : "Yangi eslatma qo'shish"}
      open={visible}
      onCancel={onCancel}
      onOk={handleSubmit}
      confirmLoading={loading}
      width={600}
      okText="Saqlash"
      cancelText="Bekor qilish"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={
          initialValues
            ? {
                ...initialValues,
                scheduledTime: dayjs(initialValues.scheduledTime),
              }
            : {
                frequency: REMINDER_FREQUENCIES.ONCE,
                type: REMINDER_TYPES.CUSTOM,
              }
        }
      >
        <Form.Item
          name="type"
          label="Eslatma turi"
          rules={[{ required: true, message: "Eslatma turini tanlang" }]}
        >
          <Select size="large">
            {reminderTypes.map((type) => (
              <Select.Option key={type.value} value={type.value}>
                <span className="mr-2">{type.icon}</span>
                {type.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="title"
          label="Sarlavha"
          rules={[{ required: true, message: "Sarlavhani kiriting" }]}
        >
          <Input size="large" placeholder="Masalan: Dori ichish" />
        </Form.Item>

        <Form.Item name="description" label="Tavsif">
          <TextArea rows={3} placeholder="Qo'shimcha ma'lumotlar..." />
        </Form.Item>

        <Form.Item
          name="scheduledTime"
          label="Vaqt"
          rules={[{ required: true, message: "Vaqtni tanlang" }]}
        >
          <DatePicker
            showTime
            format="DD.MM.YYYY HH:mm"
            size="large"
            className="w-full"
            placeholder="Vaqtni tanlang"
          />
        </Form.Item>

        <Form.Item
          name="frequency"
          label="Takrorlanish"
          rules={[{ required: true, message: "Takrorlanishni tanlang" }]}
        >
          <Radio.Group>
            {frequencies.map((freq) => (
              <Radio key={freq.value} value={freq.value}>
                {freq.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>

        <Form.Item
          noStyle
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.frequency !== currentValues.frequency
          }
        >
          {({ getFieldValue }) =>
            getFieldValue("frequency") === REMINDER_FREQUENCIES.WEEKLY ? (
              <Form.Item name="daysOfWeek" label="Hafta kunlari">
                <Checkbox.Group options={daysOfWeek} />
              </Form.Item>
            ) : null
          }
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default ReminderForm;
