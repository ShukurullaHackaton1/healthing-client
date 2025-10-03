import { Table, Tag, Button, Space } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { SCREENING_LABELS, RISK_COLORS } from "../../utils/constants";
import { formatDate } from "../../utils/helpers";

function ScreeningHistory({ screenings, loading }) {
  const navigate = useNavigate();

  const getRiskLabel = (level) => {
    const labels = {
      low: "Past",
      medium: "O'rtacha",
      high: "Yuqori",
    };
    return labels[level] || "";
  };

  const columns = [
    {
      title: "Skrining turi",
      dataIndex: "type",
      key: "type",
      render: (type) => SCREENING_LABELS[type],
    },
    {
      title: "Sana",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => formatDate(date),
      sorter: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    },
    {
      title: "Xavf darajasi",
      dataIndex: "riskLevel",
      key: "riskLevel",
      render: (level) => (
        <Tag color={RISK_COLORS[level]}>{getRiskLabel(level)}</Tag>
      ),
      filters: [
        { text: "Past", value: "low" },
        { text: "O'rtacha", value: "medium" },
        { text: "Yuqori", value: "high" },
      ],
      onFilter: (value, record) => record.riskLevel === value,
    },
    {
      title: "Ball",
      dataIndex: "riskScore",
      key: "riskScore",
      sorter: (a, b) => a.riskScore - b.riskScore,
    },
    {
      title: "Keyingi tekshiruv",
      dataIndex: "nextScreeningDate",
      key: "nextScreeningDate",
      render: (date) => formatDate(date),
    },
    {
      title: "Amallar",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/screening/${record._id}`)}
          >
            Ko'rish
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={screenings}
      rowKey="_id"
      loading={loading}
      pagination={{
        pageSize: 10,
        showSizeChanger: true,
        showTotal: (total) => `Jami: ${total} ta natija`,
      }}
      className="card-shadow"
    />
  );
}

export default ScreeningHistory;
