import { Modal, Form, Input, Select, DatePicker, Checkbox } from "antd";
import dayjs from "dayjs";

function AddMember({ visible, onCancel, onSubmit, initialValues, loading }) {
  const [form] = Form.useForm();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const formattedValues = {
        ...values,
        dateOfBirth: values.dateOfBirth.toDate(),
      };

      onSubmit(formattedValues);
      form.resetFields();
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const relations = [
    { label: "Turmush o'rtoq", value: "spouse" },
    { label: "Farzand", value: "child" },
    { label: "Ota-ona", value: "parent" },
    { label: "Aka-uka/Opa-singil", value: "sibling" },
    { label: "Boshqa", value: "other" },
  ];

  return (
    <Modal
      title={
        initialValues ? "Oila a'zosini tahrirlash" : "Oila a'zosini qo'shish"
      }
      open={visible}
      onCancel={onCancel}
      onOk={handleSubmit}
      confirmLoading={loading}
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
                dateOfBirth: dayjs(initialValues.dateOfBirth),
              }
            : {}
        }
      >
        <Form.Item
          name="name"
          label="Ism-familiya"
          rules={[{ required: true, message: "Ism-familiyani kiriting" }]}
        >
          <Input size="large" placeholder="Masalan: Alisher Navoiy" />
        </Form.Item>

        <Form.Item
          name="relation"
          label="Qarindoshlik aloqasi"
          rules={[
            { required: true, message: "Qarindoshlik aloqasini tanlang" },
          ]}
        >
          <Select size="large" placeholder="Tanlang">
            {relations.map((rel) => (
              <Select.Option key={rel.value} value={rel.value}>
                {rel.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="dateOfBirth"
          label="Tug'ilgan sana"
          rules={[{ required: true, message: "Tug'ilgan sanani kiriting" }]}
        >
          <DatePicker
            size="large"
            format="DD.MM.YYYY"
            className="w-full"
            placeholder="Sanani tanlang"
          />
        </Form.Item>

        <Form.Item name="hasDiabetes" valuePropName="checked">
          <Checkbox>Qandli diabet kasalligi bor</Checkbox>
        </Form.Item>

        <Form.Item name="chronicDiseases" label="Surunkali kasalliklar">
          <Select
            mode="tags"
            size="large"
            placeholder="Kasalliklarni kiriting"
            tokenSeparators={[","]}
          >
            <Select.Option value="Gipertoniya">Gipertoniya</Select.Option>
            <Select.Option value="Astma">Astma</Select.Option>
            <Select.Option value="Artrit">Artrit</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default AddMember;
