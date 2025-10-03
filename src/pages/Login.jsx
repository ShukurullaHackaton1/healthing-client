import { Form, Input, Button, Card, Alert } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, clearError } from "../store/slices/authSlice";
import { useEffect } from "react";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.auth
  );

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
    await dispatch(login(values));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 px-4">
      <Card className="w-full max-w-md card-shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-600 mb-2">
            AiHealthing
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Platformaga kirish</p>
        </div>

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

        <Form name="login" onFinish={onFinish} layout="vertical" size="large">
          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Email manzilni kiriting!" },
              { type: "email", message: "Email manzil noto'g'ri!" },
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="Email" />
          </Form.Item>

          <Form.Item
            name="password"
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

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              className="h-12 text-lg"
            >
              Kirish
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center space-y-2">
          <p className="text-gray-600 dark:text-gray-400">
            Hisobingiz yo'qmi?{" "}
            <Link
              to="/register"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Ro'yxatdan o'tish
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

export default Login;
