import { useState, useEffect } from "react";
import { Button, Empty, Spin } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import ReminderList from "../components/reminders/ReminderList";
import ReminderForm from "../components/reminders/ReminderForm";
import api from "../services/api";
import { useNotification } from "../hooks/useNotification";

function Reminders() {
  const { showSuccess, showError } = useNotification();
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      setLoading(true);
      const response = await api.get("/reminders");
      setReminders(response.data);
    } catch (error) {
      showError("Xatolik", "Eslatmalarni yuklashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateReminder = async (data) => {
    try {
      await api.post("/reminders", data);
      showSuccess("Saqlandi", "Eslatma yaratildi");
      setShowForm(false);
      fetchReminders();
    } catch (error) {
      showError("Xatolik", "Eslatmani saqlashda xatolik yuz berdi");
    }
  };

  const handleUpdateReminder = async (data) => {
    try {
      await api.put(`/reminders/${editingReminder._id}`, data);
      showSuccess("Yangilandi", "Eslatma yangilandi");
      setShowForm(false);
      setEditingReminder(null);
      fetchReminders();
    } catch (error) {
      showError("Xatolik", "Eslatmani yangilashda xatolik yuz berdi");
    }
  };

  const handleToggleReminder = async (id, isActive) => {
    try {
      await api.put(`/reminders/${id}`, { isActive });
      showSuccess(
        isActive ? "Yoqildi" : "O'chirildi",
        isActive ? "Eslatma yoqildi" : "Eslatma o'chirildi"
      );
      fetchReminders();
    } catch (error) {
      showError("Xatolik", "Eslatmani o'zgartirishda xatolik yuz berdi");
    }
  };

  const handleDeleteReminder = async (id) => {
    try {
      await api.delete(`/reminders/${id}`);
      showSuccess("O'chirildi", "Eslatma o'chirildi");
      fetchReminders();
    } catch (error) {
      showError("Xatolik", "Eslatmani o'chirishda xatolik yuz berdi");
    }
  };

  const handleCompleteReminder = async (id) => {
    try {
      await api.post(`/reminders/${id}/complete`);
      showSuccess("Bajarildi", "Eslatma bajarildi deb belgilandi");
      fetchReminders();
    } catch (error) {
      showError("Xatolik", "Eslatmani bajarish xatolik yuz berdi");
    }
  };

  const handleEditReminder = (reminder) => {
    setEditingReminder(reminder);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Eslatmalar
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Dori, tekshiruv va boshqa muhim voqealar
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingReminder(null);
            setShowForm(true);
          }}
        >
          Yangi eslatma
        </Button>
      </div>

      {reminders.length === 0 ? (
        <div className="text-center py-12">
          <Empty
            description="Hozircha eslatmalar yo'q"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" onClick={() => setShowForm(true)}>
              Birinchi eslatmani qo'shish
            </Button>
          </Empty>
        </div>
      ) : (
        <ReminderList
          reminders={reminders}
          onToggle={handleToggleReminder}
          onEdit={handleEditReminder}
          onDelete={handleDeleteReminder}
          onComplete={handleCompleteReminder}
          loading={loading}
        />
      )}

      <ReminderForm
        visible={showForm}
        onCancel={() => {
          setShowForm(false);
          setEditingReminder(null);
        }}
        onSubmit={editingReminder ? handleUpdateReminder : handleCreateReminder}
        initialValues={editingReminder}
        loading={loading}
      />
    </div>
  );
}

export default Reminders;
