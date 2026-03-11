import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import ProjectCard from '../components/ProjectCard';
import ScrollReveal from '../components/ScrollReveal';

const filters = [
  { value: '', label: 'Tất cả' },
  { value: 'can-ho', label: 'Căn hộ' },
  { value: 'biet-thu', label: 'Biệt thự' },
  { value: 'van-phong', label: 'Văn phòng' },
  { value: 'nha-hang', label: 'Nhà hàng' },
];

export default function Interior() {
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/projects?category=interior')
      .then((res) => {
        setProjects(res.data.data);
        setFiltered(res.data.data);
      })
      .catch(() => setError('Không thể tải dữ liệu. Vui lòng thử lại.'))
      .finally(() => setLoading(false));
  }, []);

  const handleFilter = (value) => {
    setActiveFilter(value);
    if (!value) {
      setFiltered(projects);
    } else {
      setFiltered(projects.filter((p) => p.slug.includes(value) || p.title.toLowerCase().includes(value.replace(/-/g, ' '))));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[360px] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
            alt="Nội thất"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase font-body text-[#C4A882] mb-4">Dự án</p>
            <h1 className="font-heading text-5xl md:text-6xl text-white">Nội thất</h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Header + Filter */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
            <ScrollReveal>
              <div>
                <p className="section-label">Danh mục dự án</p>
                <h2 className="font-heading text-2xl md:text-3xl text-[#1A1A1A]">
                  {filtered.length} dự án nội thất
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => handleFilter(f.value)}
                    className={`px-5 py-2 text-xs tracking-[0.15em] uppercase font-body border transition-all duration-300 ${
                      activeFilter === f.value
                        ? 'bg-[#C4A882] border-[#C4A882] text-white'
                        : 'border-gray-200 text-[#666666] hover:border-[#C4A882] hover:text-[#C4A882]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Projects Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="skeleton" style={{ aspectRatio: '4/3' }} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-[#999999] font-body">{error}</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#999999] font-body">Không tìm thấy dự án nào.</p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-[#F9F7F4]">
        <div className="container-custom">
          <div className="text-center mb-16">
            <ScrollReveal>
              <p className="section-label">Quy trình thiết kế nội thất</p>
              <h2 className="section-title">Từ ý tưởng đến hiện thực</h2>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Tư vấn & Khảo sát', desc: 'Tìm hiểu nhu cầu, phong cách và ngân sách của bạn. Khảo sát thực tế không gian.' },
              { step: '02', title: 'Thiết kế Concept', desc: 'Phát triển bảng concept, mood board và bản phác thảo tổng thể để thống nhất định hướng.' },
              { step: '03', title: 'Phát triển Chi tiết', desc: 'Bản vẽ kỹ thuật chi tiết, lựa chọn vật liệu, màu sắc và nội thất cụ thể.' },
              { step: '04', title: 'Thi công & Bàn giao', desc: 'Giám sát thi công tỉ mỉ, đảm bảo chất lượng và bàn giao đúng tiến độ.' },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <div className="text-center">
                  <div className="font-heading text-5xl text-[#C4A882]/20 font-bold mb-4">{item.step}</div>
                  <h3 className="font-heading text-lg text-[#1A1A1A] mb-3">{item.title}</h3>
                  <p className="font-body text-[#666666] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
