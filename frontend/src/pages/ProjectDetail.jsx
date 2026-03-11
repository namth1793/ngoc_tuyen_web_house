import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import ProjectCard from '../components/ProjectCard';
import ScrollReveal from '../components/ScrollReveal';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get(`/projects/${slug}`)
      .then((res) => {
        setProject(res.data.data);
        setRelated(res.data.related || []);
        setSelectedImg(res.data.data.cover_image);
      })
      .catch(() => setError('Không tìm thấy dự án.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-20">
        <div className="skeleton w-full" style={{ height: '60vh' }} />
        <div className="container-custom py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-4">
              <div className="skeleton h-8 w-1/2" />
              <div className="skeleton h-4" />
              <div className="skeleton h-4 w-5/6" />
            </div>
            <div className="skeleton h-64" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="pt-32 text-center pb-32">
        <p className="font-body text-[#999999] mb-6">{error || 'Không tìm thấy dự án.'}</p>
        <Link to="/kien-truc" className="btn-primary">Quay lại danh sách</Link>
      </div>
    );
  }

  const categoryLabel = project.category === 'architecture' ? 'Kiến trúc' : 'Nội thất';
  const categoryPath = project.category === 'architecture' ? '/kien-truc' : '/noi-that';
  const allImages = [project.cover_image, ...(project.images || [])].filter(
    (img, i, arr) => img && arr.indexOf(img) === i
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero Image */}
      <section className="relative w-full overflow-hidden pt-20">
        <motion.div
          key={selectedImg}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full"
          style={{ height: '70vh', minHeight: '400px' }}
        >
          <img
            src={selectedImg || project.cover_image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-[#F9F7F4] py-3">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-xs font-body text-[#999999]">
            <Link to="/" className="hover:text-[#C4A882] transition-colors">Trang chủ</Link>
            <span>/</span>
            <Link to={categoryPath} className="hover:text-[#C4A882] transition-colors">{categoryLabel}</Link>
            <span>/</span>
            <span className="text-[#1A1A1A]">{project.title}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <span className="text-xs tracking-[0.3em] uppercase font-body text-[#C4A882] block mb-3">
                  {categoryLabel}
                </span>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#1A1A1A] mb-6 leading-tight">
                  {project.title}
                </h1>
                <div className="gold-line mb-8" />
              </ScrollReveal>

              {/* Gallery thumbnails */}
              {allImages.length > 1 && (
                <ScrollReveal delay={0.1}>
                  <div className="grid grid-cols-4 gap-2 mb-8">
                    {allImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImg(img)}
                        className={`overflow-hidden border-2 transition-all duration-300 ${
                          selectedImg === img ? 'border-[#C4A882]' : 'border-transparent'
                        }`}
                        style={{ aspectRatio: '4/3' }}
                      >
                        <img
                          src={img}
                          alt={`${project.title} - ${i + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                      </button>
                    ))}
                  </div>
                </ScrollReveal>
              )}

              <ScrollReveal delay={0.2}>
                <div className="prose max-w-none">
                  <p className="font-body text-[#333333] text-base md:text-lg leading-relaxed whitespace-pre-line">
                    {project.description}
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div>
              <ScrollReveal direction="right" delay={0.2}>
                <div className="bg-[#F9F7F4] p-8 sticky top-28">
                  <h3 className="font-heading text-[#1A1A1A] text-lg mb-6">Thông tin dự án</h3>
                  <div className="space-y-5">
                    {project.client && (
                      <div className="border-b border-gray-200 pb-5">
                        <div className="text-xs tracking-[0.2em] uppercase font-body text-[#999999] mb-1">Chủ đầu tư</div>
                        <div className="font-body text-[#333333] text-sm">{project.client}</div>
                      </div>
                    )}
                    {project.location && (
                      <div className="border-b border-gray-200 pb-5">
                        <div className="text-xs tracking-[0.2em] uppercase font-body text-[#999999] mb-1">Địa điểm</div>
                        <div className="font-body text-[#333333] text-sm">{project.location}</div>
                      </div>
                    )}
                    {project.area && (
                      <div className="border-b border-gray-200 pb-5">
                        <div className="text-xs tracking-[0.2em] uppercase font-body text-[#999999] mb-1">Diện tích</div>
                        <div className="font-body text-[#333333] text-sm">{project.area}</div>
                      </div>
                    )}
                    {project.year && (
                      <div className="border-b border-gray-200 pb-5">
                        <div className="text-xs tracking-[0.2em] uppercase font-body text-[#999999] mb-1">Năm hoàn thành</div>
                        <div className="font-body text-[#333333] text-sm">{project.year}</div>
                      </div>
                    )}
                    <div>
                      <div className="text-xs tracking-[0.2em] uppercase font-body text-[#999999] mb-1">Hạng mục</div>
                      <div className="font-body text-[#333333] text-sm">{categoryLabel}</div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <p className="font-body text-[#666666] text-sm mb-4">Có dự án tương tự? Liên hệ tư vấn.</p>
                    <Link to="/lien-he" className="btn-primary w-full justify-center">
                      Liên hệ ngay
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="section-padding bg-[#F9F7F4]">
          <div className="container-custom">
            <ScrollReveal>
              <div className="mb-12">
                <p className="section-label">Có thể bạn quan tâm</p>
                <h2 className="section-title">Dự án liên quan</h2>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
}
