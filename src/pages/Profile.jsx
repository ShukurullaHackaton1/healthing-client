import { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Switch,
  Select,
  Avatar,
  Upload,
  Divider,
  Progress,
} from "antd";
import {
  UserOutlined,
  UploadOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import { useNotification } from "../hooks/useNotification";
import { authService } from "../services/authService";
import { useDispatch } from "react-redux";
import { updateUser } from "../store/slices/authSlice";
import { getInitials, calculateAge } from "../utils/helpers";
import { BADGES } from "../utils/constants";

function Profile() {
  const { user } = useAuth();
  const { theme, toggle } = useTheme();
  const { showSuccess, showError } = useNotification();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (values) => {
    try {
      setLoading(true);
      const updatedUser = await authService.updateProfile(values);
      dispatch(updateUser(updatedUser));
      showSuccess("Saqlandi", "Profil ma'lumotlari yangilandi");
    } catch (error) {
      showError("Xatolik", "Ma'lumotlarni yangilashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const userBadges =
    user?.gamification?.badges
      ?.map((badgeId) => Object.values(BADGES).find((b) => b.id === badgeId))
      .filter(Boolean) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Profil
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Shaxsiy ma'lumotlar va sozlamalar
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="card-shadow text-center">
            <Avatar size={120} className="bg-primary-500 mb-4">
              <span className="text-4xl">
                {getInitials(user?.firstName, user?.lastName)}
              </span>
            </Avatar>
            <h2 className="text-2xl font-bold">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {user?.email}
            </p>
            <p className="text-gray-500 mt-1">
              {calculateAge(user?.dateOfBirth)} yosh
            </p>

            <Divider />

            <div className="space-y-4">
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <TrophyOutlined className="text-2xl text-yellow-500" />
                  <span className="text-2xl font-bold">
                    Level {user?.gamification?.level || 1}
                  </span>
                </div>
                <Progress
                  percent={(user?.gamification?.points || 0) % 100}
                  strokeColor="#eab308"
                  format={() =>
                    `${(user?.gamification?.points || 0) % 100}/100`
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {user?.gamification?.points || 0}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Ball
                  </div>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {user?.gamification?.streak || 0}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Kun ketma-ket
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {userBadges.length > 0 && (
            <Card title="Nishonlar" className="card-shadow">
              <div className="grid grid-cols-2 gap-3">
                {userBadges.map((badge) => (
                  <div
                    key={badge.id}
                    className="flex flex-col items-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg"
                  >
                    <span className="text-3xl mb-1">{badge.icon}</span>
                    <span className="text-xs font-medium text-center">
                      {badge.name}
                    </span>
                    <span className="text-xs text-gray-500 text-center mt-1">
                      {badge.description}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card title="Shaxsiy ma'lumotlar" className="card-shadow">
            <Form
              form={form}
              layout="vertical"
              initialValues={{
                firstName: user?.firstName,
                lastName: user?.lastName,
                phone: user?.phone,
                hasDiabetes: user?.hasDiabetes,
                chronicDiseases: user?.chronicDiseases,
              }}
              onFinish={handleUpdateProfile}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  name="firstName"
                  label="Ism"
                  rules={[{ required: true, message: "Ismni kiriting" }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  name="lastName"
                  label="Familiya"
                  rules={[{ required: true, message: "Familiyani kiriting" }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  name="phone"
                  label="Telefon"
                  rules={[{ required: true, message: "Telefonni kiriting" }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  name="hasDiabetes"
                  label="Qandli diabet"
                  valuePropName="checked"
                >
                  <Switch checkedChildren="Ha" unCheckedChildren="Yo'q" />
                </Form.Item>
              </div>

              <Form.Item name="chronicDiseases" label="Surunkali kasalliklar">
                <Select
                  mode="tags"
                  size="large"
                  placeholder="Kasalliklarni kiriting"
                >
                  <Select.Option value="Gipertoniya">Gipertoniya</Select.Option>
                  <Select.Option value="Astma">Astma</Select.Option>
                  <Select.Option value="Artrit">Artrit</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  size="large"
                >
                  Saqlash
                </Button>
              </Form.Item>
            </Form>
          </Card>

          <Card title="Sozlamalar" className="card-shadow">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                <div>
                  <h3 className="font-semibold">Tungi rejim</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Qorong'i interfeys
                  </p>
                </div>
                <Switch checked={theme === "dark"} onChange={toggle} />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                <div>
                  <h3 className="font-semibold">Email bildirishnomalar</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Email orqali eslatmalar
                  </p>
                </div>
                <Switch
                  defaultChecked={user?.preferences?.notifications?.email}
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
                <div>
                  <h3 className="font-semibold">Push bildirishnomalar</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Brauzer bildirishnomalari
                  </p>
                </div>
                <Switch
                  defaultChecked={user?.preferences?.notifications?.push}
                />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Profile;
