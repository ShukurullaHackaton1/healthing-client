import { Badge, Dropdown, List, Button, Empty } from "antd";
import { BellOutlined, CheckOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { getRelativeTime } from "../../utils/helpers";

function NotificationBell({ reminders, onMarkAsRead }) {
  const navigate = useNavigate();

  const upcomingReminders =
    reminders
      ?.filter((r) => !r.isCompleted && r.isActive)
      .sort((a, b) => new Date(a.scheduledTime) - new Date(b.scheduledTime))
      .slice(0, 5) || [];

  const menuItems =
    upcomingReminders.length > 0 ? (
      <div className="w-80 max-h-96 overflow-auto">
        <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <span className="font-semibold">Eslatmalar</span>
          <Button
            type="link"
            size="small"
            onClick={() => navigate("/reminders")}
          >
            Barchasini ko'rish
          </Button>
        </div>
        <List
          dataSource={upcomingReminders}
          renderItem={(reminder) => (
            <List.Item
              className="hover:bg-gray-50 dark:hover:bg-slate-800 cursor-pointer px-4"
              onClick={() => navigate("/reminders")}
            >
              <List.Item.Meta
                avatar={<BellOutlined className="text-primary-500 text-xl" />}
                title={<span className="font-medium">{reminder.title}</span>}
                description={
                  <span className="text-sm text-gray-500">
                    {getRelativeTime(reminder.scheduledTime)}
                  </span>
                }
              />
            </List.Item>
          )}
        />
      </div>
    ) : (
      <div className="w-80 p-6">
        <Empty description="Eslatmalar yo'q" />
      </div>
    );

  return (
    <Dropdown overlay={menuItems} trigger={["click"]} placement="bottomRight">
      <Badge count={upcomingReminders.length} offset={[-5, 5]}>
        <Button
          type="text"
          icon={<BellOutlined className="text-xl" />}
          className="hover:bg-gray-100 dark:hover:bg-slate-700"
        />
      </Badge>
    </Dropdown>
  );
}

export default NotificationBell;
