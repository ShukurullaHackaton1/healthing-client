import { Card, List, Avatar, Tag, Button, Space, Popconfirm } from "antd";
import {
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  HeartOutlined,
} from "@ant-design/icons";
import { calculateAge } from "../../utils/helpers";

function FamilyMembers({ members, onAdd, onEdit, onDelete, onViewHealth }) {
  const getRelationColor = (relation) => {
    const colors = {
      spouse: "blue",
      child: "green",
      parent: "purple",
      sibling: "orange",
      other: "default",
    };
    return colors[relation] || "default";
  };

  const getRelationLabel = (relation) => {
    const labels = {
      spouse: "Turmush o'rtoq",
      child: "Farzand",
      parent: "Ota-ona",
      sibling: "Aka-uka/Opa-singil",
      other: "Boshqa",
    };
    return labels[relation] || relation;
  };

  return (
    <Card
      title={`Oila a'zolari (${members?.length || 0})`}
      className="card-shadow"
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          Qo'shish
        </Button>
      }
    >
      <List
        dataSource={members}
        renderItem={(member) => (
          <List.Item
            className="hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg p-4 transition-all"
            actions={[
              <Button
                type="text"
                icon={<HeartOutlined />}
                onClick={() => onViewHealth(member)}
              >
                Salomatlik
              </Button>,
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={() => onEdit(member)}
              />,
              <Popconfirm
                title="O'chirishni tasdiqlaysizmi?"
                onConfirm={() => onDelete(member.id)}
                okText="Ha"
                cancelText="Yo'q"
              >
                <Button type="text" danger icon={<DeleteOutlined />} />
              </Popconfirm>,
            ]}
          >
            <List.Item.Meta
              avatar={
                <Avatar
                  size={64}
                  icon={<UserOutlined />}
                  className="bg-primary-500"
                />
              }
              title={
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold">{member.name}</span>
                  <Tag color={getRelationColor(member.relation)}>
                    {getRelationLabel(member.relation)}
                  </Tag>
                  {member.hasDiabetes && (
                    <Tag color="red" icon={<HeartOutlined />}>
                      Diabet
                    </Tag>
                  )}
                </div>
              }
              description={
                <div className="space-y-1">
                  <p className="text-gray-600 dark:text-gray-400">
                    Yoshi: {calculateAge(member.dateOfBirth)} yosh
                  </p>
                  {member.chronicDiseases &&
                    member.chronicDiseases.length > 0 && (
                      <p className="text-sm text-gray-500">
                        Surunkali kasalliklar:{" "}
                        {member.chronicDiseases.join(", ")}
                      </p>
                    )}
                </div>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  );
}

export default FamilyMembers;
