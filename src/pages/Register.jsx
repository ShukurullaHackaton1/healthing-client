import {
  Form,
  Input,
  Button,
  Card,
  DatePicker,
  Select,
  Checkbox,
  Alert,
  Steps,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register, clearError } from "../store/slices/authSlice";
import { useEffect, useState } from "react";
import dayjs from "dayjs";

function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.auth
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const onFinish = async (values) => {
    const formattedValues = {
      email: values.email,
      password: values.password,
      firstName: values.firstName,
      lastName: values.lastName,
      dateOfBirth: values.dateOfBirth
        ? values.dateOfBirth.format("YYYY-MM-DD")
        : null,
      gender: values.gender,
      phone: values.phone,
      hasDiabetes: values.hasDiabetes || false,
      chronicDiseases: values.chronicDiseases || [],
    };

    console.log("Submitting:", formattedValues);
    await dispatch(register(formattedValues));
  };

  const handleNext = async () => {
    try {
      let fieldsToValidate = [];

      if (currentStep === 0) {
        fieldsToValidate = ["email", "password", "confirmPassword"];
      } else if (currentStep === 1) {
        fieldsToValidate = [
          "firstName",
          "lastName",
          "dateOfBirth",
          "gender",
          "phone",
        ];
      }

      await form.validateFields(fieldsToValidate);

      if (currentStep < 2) {
        setCurrentStep(currentStep + 1);
      } else {
        form.submit();
      }
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const steps = [
    { title: "Hisob" },
    { title: "Shaxsiy ma'lumotlar" },
    { title: "Salomatlik" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 px-4 py-8">
      <Card className="w-full max-w-2xl card-shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600 mb-2">
            AiHealthing
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Ro'yxatdan o'tish</p>
        </div>

        <Steps current={currentStep} items={steps} className="mb-8" />

        {error && (
          <Alert
            message="Xatolik"
            description={error}
            type="error"
            closable
            onClose={() => dispatch(clearError())}
            className="mb-4"
          />
        )}

        <Form
          form={form}
          name="register"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          initialValues={{
            hasDiabetes: false,
          }}
        >
          <div style={{ display: currentStep === 0 ? "block" : "none" }}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: "Email manzilni kiriting!" },
                { type: "email", message: "Email manzil noto'g'ri!" },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="email@example.com"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Parol"
              rules={[
                { required: true, message: "Parolni kiriting!" },
                {
                  min: 6,
                  message: "Parol kamida 6 ta belgidan iborat bo'lishi kerak!",
                },
              ]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Parol" />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="Parolni tasdiqlang"
              dependencies={["password"]}
              rules={[
                { required: true, message: "Parolni tasdiqlang!" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Parollar mos kelmadi!"));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Parolni tasdiqlang"
              />
            </Form.Item>
          </div>

          <div style={{ display: currentStep === 1 ? "block" : "none" }}>
            <Form.Item
              name="firstName"
              label="Ism"
              rules={[{ required: true, message: "Ismingizni kiriting!" }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Ismingiz" />
            </Form.Item>

            <Form.Item
              name="lastName"
              label="Familiya"
              rules={[{ required: true, message: "Familiyangizni kiriting!" }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Familiyangiz" />
            </Form.Item>

            <Form.Item
              name="dateOfBirth"
              label="Tug'ilgan sana"
              rules={[
                { required: true, message: "Tug'ilgan sanani kiriting!" },
              ]}
            >
              <DatePicker
                format="DD.MM.YYYY"
                className="w-full"
                placeholder="Sanani tanlang"
                disabledDate={(current) =>
                  current && current > dayjs().subtract(1, "year")
                }
              />
            </Form.Item>

            <Form.Item
              name="gender"
              label="Jinsi"
              rules={[{ required: true, message: "Jinsni tanlang!" }]}
            >
              <Select placeholder="Tanlang">
                <Select.Option value="male">Erkak</Select.Option>
                <Select.Option value="female">Ayol</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="phone"
              label="Telefon"
              rules={[
                { required: true, message: "Telefon raqamni kiriting!" },
                {
                  pattern: /^[\d\s\-\+\(\)]+$/,
                  message: "Telefon raqam noto'g'ri!",
                },
              ]}
            >
              <Input
                prefix={<PhoneOutlined />}
                placeholder="+998 90 123 45 67"
              />
            </Form.Item>
          </div>

          <div style={{ display: currentStep === 2 ? "block" : "none" }}>
            <Form.Item name="hasDiabetes" valuePropName="checked">
              <Checkbox>Qandli diabet kasalligim bor</Checkbox>
            </Form.Item>

            <Form.Item name="chronicDiseases" label="Surunkali kasalliklar">
              <Select
                mode="tags"
                placeholder="Kasalliklarni kiriting (majburiy emas)"
                tokenSeparators={[","]}
              >
                <Select.Option value="Gipertoniya">Gipertoniya</Select.Option>
                <Select.Option value="Astma">Astma</Select.Option>
                <Select.Option value="Artrit">Artrit</Select.Option>
                <Select.Option value="Allergyiya">Allergyiya</Select.Option>
              </Select>
            </Form.Item>

            <Alert
              message="Ma'lumotlar xavfsizligi"
              description="Barcha shaxsiy ma'lumotlaringiz shifrlangan holda saqlanadi va uchinchi shaxslarga berilmaydi."
              type="info"
              showIcon
              className="mb-4"
            />
          </div>

          <div className="flex justify-between mt-6">
            {currentStep > 0 && (
              <Button onClick={handleBack} size="large">
                Orqaga
              </Button>
            )}
            <Button
              type="primary"
              onClick={handleNext}
              loading={loading}
              size="large"
              className={currentStep === 0 ? "ml-auto" : ""}
            >
              {currentStep < 2 ? "Keyingisi" : "Ro'yxatdan o'tish"}
            </Button>
          </div>
        </Form>

        <div className="text-center mt-6 space-y-2">
          <p className="text-gray-600 dark:text-gray-400">
            Hisobingiz bormi?{" "}
            <Link
              to="/login"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Kirish
            </Link>
          </p>
          <Link
            to="/"
            className="text-primary-600 hover:text-primary-700 block"
          >
            ← Bosh sahifaga qaytish
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default Register;
