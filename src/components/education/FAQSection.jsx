import { Collapse, Card } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

const { Panel } = Collapse;

function FAQSection({ faqs }) {
  const getCategoryFAQs = (category) => {
    return faqs?.filter((faq) => faq.category === category) || [];
  };

  const categories = [
    { key: "screening", title: "Skrining haqida", icon: "🏥" },
    { key: "diabetes", title: "Diabet haqida", icon: "🩸" },
    { key: "general", title: "Umumiy savollar", icon: "❓" },
  ];

  return (
    <div className="space-y-6">
      {categories.map((category) => {
        const categoryFAQs = getCategoryFAQs(category.key);
        if (categoryFAQs.length === 0) return null;

        return (
          <Card
            key={category.key}
            title={
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{category.icon}</span>
                <span>{category.title}</span>
              </div>
            }
            className="card-shadow"
          >
            <Collapse
              accordion
              expandIconPosition="end"
              className="bg-transparent"
            >
              {categoryFAQs.map((faq, index) => (
                <Panel
                  key={index}
                  header={
                    <div className="flex items-start space-x-3">
                      <QuestionCircleOutlined className="text-primary-500 mt-1" />
                      <span className="font-medium">{faq.question}</span>
                    </div>
                  }
                  className="mb-2 bg-white dark:bg-slate-800 rounded-lg"
                >
                  <div className="pl-8 text-gray-600 dark:text-gray-400">
                    {faq.answer}
                  </div>
                </Panel>
              ))}
            </Collapse>
          </Card>
        );
      })}
    </div>
  );
}

export default FAQSection;
