import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import ProjectCard from '../components/ProjectCard';
import ScrollReveal from '../components/ScrollReveal';
import api from '../utils/api';

const stats = [
  { number: '150+', label: 'Dự án Kiến trúc' },
  { number: '200+', label: 'Dự án Nội thất' },
  { number: '50+', label: 'Chuyên gia' },
  { number: '15+', label: 'Năm kinh nghiệm' },
];

const services = [
  {
    title: 'Kiến trúc Biệt thự',
    desc: 'Thiết kế biệt thự sang trọng, độc bản, phản ánh phong cách riêng của gia chủ.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80',
  },
  {
    title: 'Thiết kế Nội thất',
    desc: 'Không gian sống hoàn hảo từng chi tiết – từ vật liệu đến ánh sáng.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80',
  },
  {
    title: 'Công trình Thương mại',
    desc: 'Văn phòng, showroom, nhà hàng mang thương hiệu và bản sắc riêng.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
  },
  {
    title: 'Resort & Khách sạn',
    desc: 'Thiết kế nghỉ dưỡng đẳng cấp, tạo trải nghiệm không thể quên.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80',
  },
  {
    title: 'Thiết kế Căn hộ',
    desc: 'Tối ưu mọi không gian, biến căn hộ bình thường thành tổ ấm lý tưởng.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
  },
  {
    title: 'Cảnh quan & Sân vườn',
    desc: 'Thiết kế cảnh quan hài hòa, nơi thiên nhiên và kiến trúc cùng thở.',
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&q=80',
  },
];

const philosophy = [
  {
    num: '01',
    title: 'Chất lượng & Nghệ thuật',
    desc: 'Mỗi công trình là một tác phẩm nghệ thuật. Chúng tôi không thỏa hiệp với chất lượng – từ bản vẽ đầu tiên đến viên gạch cuối cùng.',
  },
  {
    num: '02',
    title: 'Quy trình Chuyên nghiệp',
    desc: 'Minh bạch, đúng tiến độ, đúng ngân sách. Quy trình làm việc được chuẩn hóa sau 15 năm kinh nghiệm với hàng trăm dự án lớn nhỏ.',
  },
  {
    num: '03',
    title: 'Tin tưởng & Lâu dài',
    desc: 'Hơn 80% khách hàng quay lại lần thứ hai. Chúng tôi xây dựng mối quan hệ dài lâu, không chỉ hoàn thành một dự án.',
  },
];

// Testimonial Slider
function TestimonialSlider({ testimonials }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  if (!testimonials.length) return null;

  const t = testimonials[current];

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(t.rating || 5)].map((_, i) => (
              <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#C4A882">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>
          <blockquote className="font-heading text-xl md:text-2xl text-[#1A1A1A] leading-relaxed mb-8 italic">
            "{t.content}"
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <img
              src={t.avatar}
              alt={t.name}
              className="w-14 h-14 rounded-full object-cover"
            />
            <div className="text-left">
              <div className="font-heading text-[#1A1A1A] text-base">{t.name}</div>
              <div className="text-[#999999] text-sm font-body">{t.role}</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-[#C4A882] w-6' : 'bg-[#D4BEA0]'}`}
          />
        ))}
      </div>
    </div>
  );
}

// FAQ Accordion
function FaqAccordion({ faqs }) {
  const [open, setOpen] = useState(null);

  return (
    <div className="space-y-0 divide-y divide-gray-100">
      {faqs.map((faq) => (
        <div key={faq.id} className="py-5">
          <button
            onClick={() => setOpen(open === faq.id ? null : faq.id)}
            className="w-full flex items-center justify-between text-left gap-4"
          >
            <span className="font-heading text-[#1A1A1A] text-base md:text-lg leading-snug">
              {faq.question}
            </span>
            <span className={`flex-shrink-0 w-6 h-6 border border-[#C4A882] flex items-center justify-center transition-transform duration-300 ${open === faq.id ? 'rotate-45' : ''}`}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 2v8M2 6h8" stroke="#C4A882" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </span>
          </button>
          <AnimatePresence>
            {open === faq.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="font-body text-[#666666] text-sm md:text-base leading-relaxed pt-4 pr-10">
                  {faq.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [news, setNews] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [projRes, newsRes, testRes, faqRes] = await Promise.all([
          api.get('/projects?featured=true'),
          api.get('/news'),
          api.get('/testimonials'),
          api.get('/faqs'),
        ]);
        setFeaturedProjects(projRes.data.data.slice(0, 6));
        setNews(newsRes.data.data.slice(0, 3));
        setTestimonials(testRes.data.data);
        setFaqs(faqRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* ===== HERO ===== */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80"
            alt="Hoàng Kim Architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-xs tracking-[0.4em] uppercase font-body text-[#C4A882] mb-6"
          >
            Kiến trúc & Nội thất
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-6"
          >
            Tinh tế – Sang trọng – Bền vững
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="font-body text-white/80 text-base md:text-lg max-w-xl mx-auto mb-10"
          >
            Chúng tôi tạo ra những không gian vượt thời gian – nơi kiến trúc gặp nghệ thuật, nơi mỗi công trình kể một câu chuyện riêng.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/kien-truc" className="btn-primary">
              Xem dự án
            </Link>
            <Link to="/lien-he" className="btn-outline border-white text-white hover:bg-white hover:text-[#1A1A1A]">
              Tư vấn miễn phí
            </Link>
          </motion.div>
        </div>
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/60 text-xs tracking-[0.3em] uppercase font-body">Cuộn xuống</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-0.5 h-8 bg-white/40"
          />
        </motion.div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"
                  alt="Hoàng Kim Studio"
                  className="w-full object-cover"
                  style={{ aspectRatio: '4/5' }}
                />
                <div className="absolute -bottom-6 -right-6 bg-[#C4A882] p-8 hidden lg:block">
                  <div className="text-white text-center">
                    <div className="font-heading text-4xl font-bold">15</div>
                    <div className="text-xs tracking-[0.2em] uppercase font-body mt-1">Năm kinh nghiệm</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <p className="section-label">Về chúng tôi</p>
                <h2 className="section-title mb-6">
                  Nghệ thuật tạo nên không gian sống lý tưởng
                </h2>
                <div className="gold-line mb-8" />
                <p className="section-subtitle mb-6">
                  Hoàng Kim được thành lập năm 2009 với niềm tin rằng kiến trúc và thiết kế nội thất có thể thay đổi cuộc sống con người. Chúng tôi không chỉ thiết kế công trình – chúng tôi tạo ra trải nghiệm sống.
                </p>
                <p className="section-subtitle mb-8">
                  Với đội ngũ hơn 50 kiến trúc sư và nhà thiết kế tài năng, chúng tôi đã hoàn thành hơn 350 dự án từ Hà Nội đến TP.HCM, từ biệt thự ven biển đến penthouse giữa lòng đô thị.
                </p>
                <Link to="/gioi-thieu" className="btn-primary">
                  Tìm hiểu thêm
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== PHILOSOPHY ===== */}
      <section className="section-padding bg-[#F9F7F4]">
        <div className="container-custom">
          <div className="text-center mb-16">
            <ScrollReveal>
              <p className="section-label">Triết lý thiết kế</p>
              <h2 className="section-title">Ba trụ cột của Hoàng Kim</h2>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {philosophy.map((p, i) => (
              <ScrollReveal key={p.num} delay={i * 0.15}>
                <div className="group">
                  <div className="font-heading text-6xl text-[#C4A882]/20 font-bold mb-4 group-hover:text-[#C4A882]/40 transition-colors duration-500">
                    {p.num}
                  </div>
                  <h3 className="font-heading text-xl text-[#1A1A1A] mb-4">{p.title}</h3>
                  <div className="w-8 h-0.5 bg-[#C4A882] mb-4 group-hover:w-16 transition-all duration-500" />
                  <p className="font-body text-[#666666] text-sm leading-relaxed">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <ScrollReveal>
              <div>
                <p className="section-label">Dự án nổi bật</p>
                <h2 className="section-title">Công trình tiêu biểu</h2>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <Link to="/kien-truc" className="btn-outline self-start">
                Xem tất cả
              </Link>
            </ScrollReveal>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton" style={{ aspectRatio: '4/3' }} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredProjects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section-padding bg-[#1A1A1A]">
        <div className="container-custom">
          <div className="text-center mb-16">
            <ScrollReveal>
              <p className="text-xs tracking-[0.3em] uppercase font-body font-medium text-[#C4A882] mb-3">Dịch vụ</p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
                Chúng tôi làm gì
              </h2>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className="group relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h3 className="font-heading text-white text-xl mb-2">{s.title}</h3>
                    <p className="font-body text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-400 transform translate-y-2 group-hover:translate-y-0">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-20 bg-[#F9F7F4]">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="font-heading text-5xl md:text-6xl text-[#C4A882] font-bold mb-2">
                    {s.number}
                  </div>
                  <div className="text-xs tracking-[0.2em] uppercase font-body text-[#666666]">
                    {s.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <ScrollReveal>
              <p className="section-label">Khách hàng nói gì</p>
              <h2 className="section-title">Đánh giá từ khách hàng</h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            {testimonials.length > 0 ? (
              <TestimonialSlider testimonials={testimonials} />
            ) : (
              <div className="skeleton h-40 max-w-3xl mx-auto" />
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="section-padding bg-[#F9F7F4]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <ScrollReveal direction="left">
              <div className="lg:sticky lg:top-32">
                <p className="section-label">Câu hỏi thường gặp</p>
                <h2 className="section-title mb-6">Bạn muốn biết điều gì?</h2>
                <div className="gold-line mb-6" />
                <p className="section-subtitle mb-8">
                  Chúng tôi hiểu rằng việc bắt đầu một dự án xây dựng hay thiết kế luôn đi kèm nhiều thắc mắc. Đây là những câu hỏi khách hàng hay hỏi nhất.
                </p>
                <Link to="/lien-he" className="btn-primary">
                  Hỏi thêm câu hỏi
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              {faqs.length > 0 ? (
                <FaqAccordion faqs={faqs} />
              ) : (
                <div className="space-y-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="skeleton h-14" />
                  ))}
                </div>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== BLOG PREVIEW ===== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <ScrollReveal>
              <div>
                <p className="section-label">Tin tức</p>
                <h2 className="section-title">Kiến thức & Cảm hứng</h2>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <Link to="/tin-tuc" className="btn-outline self-start">
                Xem tất cả
              </Link>
            </ScrollReveal>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="skeleton" style={{ aspectRatio: '16/9' }} />
                  <div className="skeleton h-4 w-1/3" />
                  <div className="skeleton h-6" />
                  <div className="skeleton h-4" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {news.map((article, i) => (
                <BlogCard key={article.id} article={article} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section className="relative py-24 lg:py-32 bg-[#1A1A1A] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom text-center">
          <ScrollReveal>
            <p className="text-xs tracking-[0.4em] uppercase font-body text-[#C4A882] mb-4">Bắt đầu hành trình của bạn</p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              Bắt đầu dự án<br />của bạn
            </h2>
            <p className="font-body text-white/70 text-base md:text-lg max-w-xl mx-auto mb-10">
              Hãy chia sẻ ý tưởng của bạn với chúng tôi. Cuộc tư vấn đầu tiên hoàn toàn miễn phí và không ràng buộc.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/lien-he" className="btn-primary">
                Liên hệ ngay
              </Link>
              <a href="tel:+84905123456" className="btn-outline border-white text-white hover:bg-white hover:text-[#1A1A1A]">
                0905 123 456
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  );
}
