import { useState } from "react";
import { Tabs, Row, Col, Input, Select, Modal } from "antd";
import {
  SearchOutlined,
  BookOutlined,
  PlayCircleOutlined,
  QuestionCircleOutlined,
} from "@ant-design/icons";
import ArticleCard from "../components/education/ArticleCard";
import VideoPlayer from "../components/education/VideoPlayer";
import FAQSection from "../components/education/FAQSection";

const { Search } = Input;

function Education() {
  const [activeTab, setActiveTab] = useState("articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showArticleModal, setShowArticleModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const articles = [
    {
      id: 1,
      title: "Qandli Diabet: Asosiy Ma'lumotlar",
      description:
        "Qandli diabet kasalligi, uning turlari, belgilari va davolash usullari haqida to'liq ma'lumot",
      category: "diabetes",
      image: null,
      readTime: 10,
      views: 1250,
      content: `
        <h2>Qandli Diabet Nima?</h2>
        <p>Qandli diabet - bu qonda shakar miqdorining haddan tashqari ko'payishi bilan tavsiflanuvchi surunkali kasallik...</p>
        
        <h3>Diabetning Turlari</h3>
        <ul>
          <li><strong>1-tip diabet:</strong> Oshqozon osti bezi insulin ishlab chiqarmaydi</li>
          <li><strong>2-tip diabet:</strong> Tana insulin ta'siriga qarshilik ko'rsatadi</li>
          <li><strong>Homiladorlik diabeti:</strong> Homiladorlik davrida paydo bo'ladi</li>
        </ul>
        
        <h3>Belgilari</h3>
        <ul>
          <li>Tez-tez chanqash</li>
          <li>Ko'p siyish</li>
          <li>Charchoq</li>
          <li>Ko'rish qobiliyatining pasayishi</li>
          <li>Yaralarga sekin bitish</li>
        </ul>
        
        <h3>Oldini Olish</h3>
        <p>Sog'lom ovqatlanish, muntazam jismoniy faoliyat va vazanni nazorat qilish diabet xavfini kamaytiradi.</p>
      `,
    },
    {
      id: 2,
      title: "Yurak-Qon Tomir Kasalliklari va Profilaktika",
      description:
        "Yurak-qon tomir kasalliklarining sabablari va ularni oldini olish yo'llari",
      category: "screening",
      image: null,
      readTime: 8,
      views: 980,
      content: `
        <h2>Yurak-Qon Tomir Kasalliklari</h2>
        <p>Yurak-qon tomir kasalliklari - bu yurak va qon tomirlari bilan bog'liq kasalliklar to'plami...</p>
      `,
    },
    {
      id: 3,
      title: "Sog'lom Ovqatlanish Tamoyillari",
      description:
        "Sog'lom va muvozanatli ovqatlanish uchun asosiy qoidalar va maslahatlar",
      category: "nutrition",
      image: null,
      readTime: 12,
      views: 1500,
      content: `
        <h2>Sog'lom Ovqatlanish</h2>
        <p>Sog'lom ovqatlanish - salomatlikning asosi...</p>
      `,
    },
  ];

  const videos = [
    {
      id: 1,
      title: "Qon shakarini o'lchash bo'yicha ko'rsatmalar",
      description: "Glyukometr yordamida qon shakarini to'g'ri o'lchash usuli",
      thumbnail: "https://via.placeholder.com/400x300",
      duration: "5:30",
      url: "https://www.youtube.com/embed/example1",
    },
    {
      id: 2,
      title: "Jismoniy mashqlar diabet uchun",
      description:
        "Diabet bilan og'rigan bemorlar uchun foydali jismoniy mashqlar",
      thumbnail: "https://via.placeholder.com/400x300",
      duration: "8:45",
      url: "https://www.youtube.com/embed/example2",
    },
    {
      id: 3,
      title: "Sog'lom ovqatlanish rejasi",
      description: "Diabet uchun sog'lom ovqatlanish rejasini tuzish",
      thumbnail: "https://via.placeholder.com/400x300",
      duration: "10:15",
      url: "https://www.youtube.com/embed/example3",
    },
  ];

  const faqs = [
    {
      category: "screening",
      question: "Skrining qancha vaqt oladi?",
      answer:
        "Skrining so'rovnomasi taxminan 10-15 daqiqa davom etadi. Natijalar darhol taqdim etiladi.",
    },
    {
      category: "screening",
      question: "Qancha tez-tez skrining o'tkazish kerak?",
      answer:
        "Xavf darajasiga qarab, 3 oydan 1 yilgacha bo'lgan davrlarda skrining o'tkazish tavsiya etiladi.",
    },
    {
      category: "diabetes",
      question: "Qon shakarini qachon o'lchash kerak?",
      answer:
        "Qon shakarini kuniga kamida 3 marta o'lchash tavsiya etiladi: nonushtadan oldin, tushlikdan keyin va kechki ovqatdan oldin.",
    },
    {
      category: "diabetes",
      question: "Normal qon shakari darajasi qancha?",
      answer:
        "Och qorinda 70-100 mg/dL, ovqatdan keyin 2 soatda 140 mg/dL dan past bo'lishi kerak.",
    },
    {
      category: "general",
      question: "Platformadan bepul foydalanish mumkinmi?",
      answer:
        "Ha, platforma to'liq bepul. Bu O'zbekiston Sog'liqni Saqlash Vazirligi tomonidan qo'llab-quvvatlanadi.",
    },
    {
      category: "general",
      question: "Ma'lumotlarim xavfsizmi?",
      answer:
        "Ha, barcha ma'lumotlar shifrlangan holda saqlanadi va maxfiylik qoidalariga rioya qilinadi.",
    },
  ];

  const categories = [
    { label: "Barchasi", value: "all" },
    { label: "Skrining", value: "screening" },
    { label: "Diabet", value: "diabetes" },
    { label: "Ovqatlanish", value: "nutrition" },
    { label: "Jismoniy mashq", value: "exercise" },
  ];

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    setShowArticleModal(true);
  };

  const handleVideoPlay = (video) => {
    setSelectedVideo(video);
    setShowVideoModal(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Ta'lim
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Salomatlik haqida foydali ma'lumotlar
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <Search
          placeholder="Qidirish..."
          prefix={<SearchOutlined />}
          size="large"
          onChange={(e) => setSearchQuery(e.target.value)}
          className="md:flex-1"
        />
        <Select
          value={selectedCategory}
          onChange={setSelectedCategory}
          size="large"
          className="w-full md:w-48"
        >
          {categories.map((cat) => (
            <Select.Option key={cat.value} value={cat.value}>
              {cat.label}
            </Select.Option>
          ))}
        </Select>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        <Tabs.TabPane
          tab={
            <span>
              <BookOutlined /> Maqolalar
            </span>
          }
          key="articles"
        >
          <Row gutter={[16, 16]}>
            {filteredArticles.map((article) => (
              <Col key={article.id} xs={24} sm={12} lg={8}>
                <ArticleCard
                  article={article}
                  onClick={() => handleArticleClick(article)}
                />
              </Col>
            ))}
          </Row>
        </Tabs.TabPane>

        <Tabs.TabPane
          tab={
            <span>
              <PlayCircleOutlined /> Videolar
            </span>
          }
          key="videos"
        >
          <Row gutter={[16, 16]}>
            {videos.map((video) => (
              <Col key={video.id} xs={24} sm={12} lg={8}>
                <VideoPlayer video={video} onPlay={handleVideoPlay} />
              </Col>
            ))}
          </Row>
        </Tabs.TabPane>

        <Tabs.TabPane
          tab={
            <span>
              <QuestionCircleOutlined /> Ko'p So'raladigan Savollar
            </span>
          }
          key="faq"
        >
          <FAQSection faqs={faqs} />
        </Tabs.TabPane>
      </Tabs>

      <Modal
        title={selectedArticle?.title}
        open={showArticleModal}
        onCancel={() => {
          setShowArticleModal(false);
          setSelectedArticle(null);
        }}
        footer={null}
        width={800}
      >
        {selectedArticle && (
          <div
            className="prose dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
          />
        )}
      </Modal>

      <Modal
        title={selectedVideo?.title}
        open={showVideoModal}
        onCancel={() => {
          setShowVideoModal(false);
          setSelectedVideo(null);
        }}
        footer={null}
        width={800}
      >
        {selectedVideo && (
          <div className="space-y-4">
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={selectedVideo.url}
                title={selectedVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              {selectedVideo.description}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Education;
