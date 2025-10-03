import {
  List,
  Card,
  Tag,
  Switch,
  Button,
  Popconfirm,
  Badge,
  Empty,
} from "antd";
import {
  ClockCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  BellOutlined,
} from "@ant-design/icons";
import { formatDateTime, getRelativeTime } from "../../utils/helpers";
import { REMINDER_TYPES } from "../../utils/constants";

function ReminderList({
  reminders,
  onToggle,
  onEdit,
  onDelete,
  onComplete,
  loading,
}) {
  const getReminderIcon = (type) => {
    const icons = {
      screening: "🏥",
      medication: "💊",
      glucose_check: "🩸",
      meal: "🍽️",
      exercise: "🏃",
      doctor_appointment: "👨‍⚕️",
      custom: "📌",
    };
    return icons[type] || "📌";
  };

  const getReminderTypeLabel = (type) => {
    const labels = {
      screening: "Skrining",
      medication: "Dori",
      glucose_check: "Qon shakari tekshiruvi",
      meal: "Ovqat",
      exercise: "Jismoniy mashq",
      doctor_appointment: "Shifokor qabuliga",
      custom: "Shaxsiy",
    };
    return labels[type] || "Eslatma";
  };

  const getFrequencyLabel = (frequency) => {
    const labels = {
      once: "Bir marta",
      daily: "Har kuni",
      weekly: "Har hafta",
      monthly: "Har oy",
      yearly: "Har yil",
    };
    return labels[frequency] || "";
  };

  const isPastDue = (scheduledTime) => {
    return new Date(scheduledTime) < new Date();
  };

  const upcomingReminders = reminders.filter(
    (r) => !r.isCompleted && r.isActive
  );
  const completedReminders = reminders.filter((r) => r.isCompleted);

  return (
    <div className="space-y-6">
      {upcomingReminders.length > 0 ? (
        <Card
          title={`Faol eslatmalar (${upcomingReminders.length})`}
          className="card-shadow"
        >
          <List
            dataSource={upcomingReminders}
            loading={loading}
            renderItem={(reminder) => (
              <List.Item
                className={`rounded-lg mb-3 p-4 transition-all ${
                  isPastDue(reminder.scheduledTime)
                    ? "bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500"
                    : "bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500"
                }`}
                actions={[
                  <Switch
                    checked={reminder.isActive}
                    onChange={() => onToggle(reminder._id, !reminder.isActive)}
                    checkedChildren="Faol"
                    unCheckedChildren="O'chiq"
                  />,
                  <Button
                    type="text"
                    icon={<EditOutlined />}
                    onClick={() => onEdit(reminder)}
                  />,
                  <Popconfirm
                    title="Eslatmani o'chirishni tasdiqlaysizmi?"
                    onConfirm={() => onDelete(reminder._id)}
                    okText="Ha"
                    cancelText="Yo'q"
                  >
                    <Button type="text" danger icon={<DeleteOutlined />} />
                  </Popconfirm>,
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <div className="text-4xl">
                      {getReminderIcon(reminder.type)}
                    </div>
                  }
                  title={
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-lg">
                        {reminder.title}
                      </span>
                      <Tag color="blue">
                        {getReminderTypeLabel(reminder.type)}
                      </Tag>
                      {reminder.frequency !== "once" && (
                        <Tag color="purple">
                          {getFrequencyLabel(reminder.frequency)}
                        </Tag>
                      )}
                      {isPastDue(reminder.scheduledTime) && (
                        <Badge status="error" text="Kechikkan" />
                      )}
                    </div>
                  }
                  description={
                    <div className="space-y-2">
                      {reminder.description && (
                        <p className="text-gray-600 dark:text-gray-400">
                          {reminder.description}
                        </p>
                      )}
                      <div className="flex items-center space-x-4 text-sm">
                        <span
                          className={
                            isPastDue(reminder.scheduledTime)
                              ? "text-red-600 font-medium"
                              : "text-gray-600 dark:text-gray-400"
                          }
                        >
                          <ClockCircleOutlined className="mr-1" />
                          {formatDateTime(reminder.scheduledTime)}
                        </span>
                        <span className="text-gray-500">
                          ({getRelativeTime(reminder.scheduledTime)})
                        </span>
                      </div>
                    </div>
                  }
                />
                <div className="ml-4">
                  <Button
                    type="primary"
                    size="large"
                    onClick={() => onComplete(reminder._id)}
                    className="min-w-[120px]"
                  >
                    Bajarildi
                  </Button>
                </div>
              </List.Item>
            )}
          />
        </Card>
      ) : (
        <Card className="card-shadow">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Hozircha faol eslatmalar yo'q"
          />
        </Card>
      )}

      {completedReminders.length > 0 && (
        <Card
          title={`Bajarilgan eslatmalar (${completedReminders.length})`}
          className="card-shadow"
        >
          <List
            dataSource={completedReminders}
            renderItem={(reminder) => (
              <List.Item className="bg-green-50 dark:bg-green-900/20 rounded-lg mb-3 p-4 opacity-75">
                <List.Item.Meta
                  avatar={
                    <div className="text-3xl opacity-50">
                      {getReminderIcon(reminder.type)}
                    </div>
                  }
                  title={
                    <div className="flex items-center space-x-2">
                      <span className="line-through">{reminder.title}</span>
                      <Tag color="green">Bajarildi</Tag>
                    </div>
                  }
                  description={
                    <span className="text-sm text-gray-500">
                      Bajarilgan: {formatDateTime(reminder.completedAt)}
                    </span>
                  }
                />
              </List.Item>
            )}
          />
        </Card>
      )}
    </div>
  );
}

export default ReminderList;
