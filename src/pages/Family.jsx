import { useState, useEffect } from "react";
import { Button, Empty, Spin, Modal } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import FamilyMembers from "../components/family/FamilyMembers";
import FamilyHealth from "../components/family/FamilyHealth";
import AddMember from "../components/family/AddMember";
import { authService } from "../services/authService";
import { useNotification } from "../hooks/useNotification";
import { useAuth } from "../hooks/useAuth";

function Family() {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [showHealthModal, setShowHealthModal] = useState(false);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const profile = await authService.getProfile();
      setMembers(profile.familyMembers || []);
    } catch (error) {
      showError("Xatolik", "Ma'lumotlarni yuklashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (data) => {
    try {
      await authService.addFamilyMember(data);
      showSuccess("Qo'shildi", "Oila a'zosi qo'shildi");
      setShowAddForm(false);
      fetchMembers();
    } catch (error) {
      showError("Xatolik", "Oila a'zosini qo'shishda xatolik yuz berdi");
    }
  };

  const handleEditMember = (member) => {
    setEditingMember(member);
    setShowAddForm(true);
  };

  const handleDeleteMember = async (memberId) => {
    try {
      const updatedMembers = members.filter((m) => m.id !== memberId);
      await authService.updateProfile({ familyMembers: updatedMembers });
      showSuccess("O'chirildi", "Oila a'zosi o'chirildi");
      fetchMembers();
    } catch (error) {
      showError("Xatolik", "Oila a'zosini o'chirishda xatolik yuz berdi");
    }
  };

  const handleViewHealth = (member) => {
    setSelectedMember(member);
    setShowHealthModal(true);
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
            Oilam
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Oila a'zolaringiz salomatligini kuzatib boring
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingMember(null);
            setShowAddForm(true);
          }}
        >
          Oila a'zosi qo'shish
        </Button>
      </div>

      {members.length === 0 ? (
        <div className="text-center py-12">
          <Empty
            description="Hozircha oila a'zolari qo'shilmagan"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" onClick={() => setShowAddForm(true)}>
              Birinchi oila a'zosini qo'shish
            </Button>
          </Empty>
        </div>
      ) : (
        <FamilyMembers
          members={members}
          onAdd={() => setShowAddForm(true)}
          onEdit={handleEditMember}
          onDelete={handleDeleteMember}
          onViewHealth={handleViewHealth}
        />
      )}

      <AddMember
        visible={showAddForm}
        onCancel={() => {
          setShowAddForm(false);
          setEditingMember(null);
        }}
        onSubmit={handleAddMember}
        initialValues={editingMember}
        loading={loading}
      />

      <Modal
        title="Salomatlik ma'lumotlari"
        open={showHealthModal}
        onCancel={() => {
          setShowHealthModal(false);
          setSelectedMember(null);
        }}
        footer={null}
        width={800}
      >
        <FamilyHealth member={selectedMember} screenings={[]} />
      </Modal>
    </div>
  );
}

export default Family;
