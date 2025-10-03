import { Card, List, Checkbox, Tag, Button, Empty, TimePicker } from "antd";
import {
  ClockCircleOutlined,
  CheckCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import dayjs from "dayjs";

function MedicationTracker({ medications, onUpdate, onAdd }) {
  const [localMedications, setLocalMedications] = useState(medications || []);

  const handleToggle = (index) => {
    const updated = [...localMedications];
    updated[index].taken = !updated[index].taken;
    setLocalMedications(updated);

    if (onUpdate) {
      onUpdate(updated);
    }
  };

  const upcomingMeds = localMedications.filter((med) => !med.taken);
  const takenMeds = localMedications.filter((med) => med.taken);

  return (
    <Card
      title="Dori-darmonlar"
      className="card-shadow"
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
          Qo'shish
        </Button>
      }
    >
      {localMedications.length === 0 ? (
        <Empty description="Dori-darmonlar qo'shilmagan" />
      ) : (
        <div className="space-y-4">
          {upcomingMeds.length > 0 && (
            <div>
              <h4 className="font-semibold mb-3 text-orange-600 flex items-center">
                <ClockCircleOutlined className="mr-2" />
                Kutilayotgan ({upcomingMeds.length})
              </h4>
              <List
                dataSource={upcomingMeds}
                renderItem={(med, index) => {
                  const originalIndex = localMedications.findIndex(
                    (m) => m === med
                  );
                  return (
                    <List.Item
                      className="bg-orange-50 dark:bg-orange-900/20 rounded-lg mb-2 px-4"
                      actions={[
                        <Checkbox
                          checked={med.taken}
                          onChange={() => handleToggle(originalIndex)}
                        >
                          Qabul qilindi
                        </Checkbox>,
                      ]}
                    >
                      <List.Item.Meta
                        title={
                          <div className="flex items-center">
                            <span className="font-medium">{med.name}</span>
                            <Tag color="blue" className="ml-2">
                              {med.dosage}
                            </Tag>
                          </div>
                        }
                        description={
                          <span className="text-orange-600 font-medium">
                            <ClockCircleOutlined className="mr-1" />
                            {med.time}
                          </span>
                        }
                      />
                    </List.Item>
                  );
                }}
              />
            </div>
          )}

          {takenMeds.length > 0 && (
            <div>
              <h4 className="font-semibold mb-3 text-green-600 flex items-center">
                <CheckCircleOutlined className="mr-2" />
                Qabul qilingan ({takenMeds.length})
              </h4>
              <List
                dataSource={takenMeds}
                renderItem={(med, index) => {
                  const originalIndex = localMedications.findIndex(
                    (m) => m === med
                  );
                  return (
                    <List.Item
                      className="bg-green-50 dark:bg-green-900/20 rounded-lg mb-2 px-4 opacity-75"
                      actions={[
                        <Checkbox
                          checked={med.taken}
                          onChange={() => handleToggle(originalIndex)}
                        >
                          Qabul qilindi
                        </Checkbox>,
                      ]}
                    >
                      <List.Item.Meta
                        title={
                          <div className="flex items-center">
                            <span className="font-medium line-through">
                              {med.name}
                            </span>
                            <Tag color="blue" className="ml-2">
                              {med.dosage}
                            </Tag>
                          </div>
                        }
                        description={
                          <span className="text-green-600">
                            <CheckCircleOutlined className="mr-1" />
                            {med.time}
                          </span>
                        }
                      />
                    </List.Item>
                  );
                }}
              />
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export default MedicationTracker;
