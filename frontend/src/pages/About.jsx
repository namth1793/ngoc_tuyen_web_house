import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const team = [
  {
    name: 'KTS. Nguyễn Hoàng Kim',
    role: 'Founder & Principal Architect',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    bio: 'Tốt nghiệp xuất sắc Đại học Kiến trúc Hà Nội, học bổng nghiên cứu tại Pháp. 20 năm kinh nghiệm thiết kế.',
  },
  {
    name: 'KTS. Trần Thị Minh Châu',
    role: 'Head of Interior Design',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    bio: 'Chuyên gia nội thất cao cấp với kinh nghiệm làm việc tại Singapore và Nhật Bản. Phong cách đặc trưng: Japandi.',
  },
  {
    name: 'KTS. Lê Đức Mạnh',
    role: 'Senior Architect',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    bio: 'Chuyên sâu về kiến trúc bền vững và công trình xanh. Đang theo đuổi chứng nhận LEED AP.',
  },
  {
    name: 'KTS. Phạm Thị Thu Hà',
    role: 'Design Director',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    bio: 'Chuyên gia về kiến trúc thương mại và hospitality. Đã thiết kế hơn 30 khách sạn và resort cao cấp.',
  },
];

const milestones = [
  { year: '2009', event: 'Thành lập Hoàng Kim Studio tại Đà Nẵng với 5 thành viên sáng lập.' },
  { year: '2012', event: 'Hoàn thành dự án resort đầu tiên – giải thưởng Kiến trúc miền Trung.' },
  { year: '2015', event: 'Mở rộng dịch vụ thiết kế nội thất cao cấp. Đội ngũ tăng lên 25 người.' },
  { year: '2018', event: 'Top 10 Studio Kiến trúc xuất sắc Việt Nam (tạp chí Architecture Vietnam).' },
  { year: '2020', event: 'Ra mắt bộ phận Sustainable Design – thiết kế công trình xanh bền vững.' },
  { year: '2023', event: 'Kỷ niệm 15 năm. 350+ dự án hoàn thành. 50+ chuyên gia trong đội ngũ.' },
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[400px] flex items-end pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
            alt="Hoàng Kim Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.4em] uppercase font-body text-[#C4A882] mb-4">Về chúng tôi</p>
            <h1 className="font-heading text-5xl md:text-6xl text-white">Giới thiệu</h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div>
                <p className="section-label">Câu chuyện của chúng tôi</p>
                <h2 className="section-title mb-6">15 năm kiến tạo không gian</h2>
                <div className="gold-line mb-8" />
                <div className="space-y-5 text-[#666666] font-body leading-relaxed">
                  <p>
                    Hoàng Kim được thành lập vào năm 2009 bởi KTS. Nguyễn Hoàng Kim với một niềm tin giản dị nhưng sâu sắc: kiến trúc tốt không phải là xa xỉ – đó là quyền của mọi người được sống trong không gian đẹp, tiện nghi và truyền cảm hứng.
                  </p>
                  <p>
                    Từ một studio nhỏ 5 người tại Đà Nẵng, chúng tôi đã phát triển thành đội ngũ 50+ kiến trúc sư và nhà thiết kế tài năng, với hơn 350 dự án được hoàn thành trên khắp Việt Nam và một số dự án quốc tế.
                  </p>
                  <p>
                    Chúng tôi đặc biệt tự hào về chiều sâu của mối quan hệ với khách hàng – hơn 80% dự án của chúng tôi đến từ khách hàng quay lại hoặc giới thiệu từ bạn bè, gia đình. Đó là thước đo thực sự nhất cho chất lượng công việc của chúng tôi.
                  </p>
                  <p>
                    Triết lý của chúng tôi không thay đổi sau 15 năm: lắng nghe sâu, thiết kế cẩn thận, thi công tỉ mỉ và luôn đặt con người làm trung tâm của mọi quyết định thiết kế.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
                  alt=""
                  className="w-full object-cover"
                  style={{ aspectRatio: '3/4' }}
                />
                <div className="flex flex-col gap-4 mt-8">
                  <img
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80"
                    alt=""
                    className="w-full object-cover"
                    style={{ aspectRatio: '3/4' }}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-[#F9F7F4]">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <ScrollReveal>
              <p className="section-label">Triết lý thiết kế</p>
              <h2 className="section-title mb-6">Chúng tôi tin vào điều gì</h2>
              <div className="gold-line mx-auto mb-8" />
              <p className="section-subtitle">
                Mỗi công trình là một cuộc đối thoại giữa kiến trúc sư và người sử dụng – giữa không gian nhân tạo và thiên nhiên xung quanh. Chúng tôi thiết kế không gian để phục vụ cuộc sống, không phải ngược lại.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '◇', title: 'Con người là trung tâm', desc: 'Mọi quyết định thiết kế đều bắt đầu từ câu hỏi: người dùng sẽ cảm thấy thế nào trong không gian này? Công năng và cảm xúc phải đi đôi với nhau.' },
              { icon: '◈', title: 'Bền vững & Trách nhiệm', desc: 'Chúng tôi thiết kế cho tương lai – sử dụng vật liệu bền vững, tiết kiệm năng lượng và giảm thiểu tác động môi trường trong mỗi dự án.' },
              { icon: '◉', title: 'Bản sắc địa phương', desc: 'Mỗi vùng đất có văn hóa, khí hậu và vật liệu riêng. Chúng tôi luôn lắng nghe đất đai và tạo ra kiến trúc có gốc rễ địa phương thay vì copy phong cách nước ngoài.' },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.15}>
                <div className="bg-white p-8 h-full">
                  <div className="text-[#C4A882] text-3xl mb-4">{item.icon}</div>
                  <h3 className="font-heading text-xl text-[#1A1A1A] mb-4">{item.title}</h3>
                  <p className="font-body text-[#666666] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <ScrollReveal>
              <p className="section-label">Đội ngũ</p>
              <h2 className="section-title">Những con người tạo nên Hoàng Kim</h2>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.1}>
                <div className="group text-center">
                  <div className="overflow-hidden mb-5" style={{ aspectRatio: '3/4' }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="w-8 h-0.5 bg-[#C4A882] mx-auto mb-3" />
                  <h3 className="font-heading text-[#1A1A1A] text-base mb-1">{member.name}</h3>
                  <p className="text-[#C4A882] text-xs tracking-[0.15em] uppercase font-body mb-3">{member.role}</p>
                  <p className="text-[#999999] text-sm font-body leading-relaxed">{member.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="section-padding bg-[#1A1A1A]">
        <div className="container-custom">
          <div className="text-center mb-16">
            <ScrollReveal>
              <p className="text-xs tracking-[0.3em] uppercase font-body font-medium text-[#C4A882] mb-3">Hành trình</p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
                Các cột mốc quan trọng
              </h2>
            </ScrollReveal>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-[68px] top-0 bottom-0 w-px bg-[#333333]" />
              <div className="space-y-8">
                {milestones.map((m, i) => (
                  <ScrollReveal key={m.year} delay={i * 0.1}>
                    <div className="flex gap-8">
                      <div className="flex-shrink-0 w-16 text-right">
                        <span className="font-heading text-[#C4A882] text-lg">{m.year}</span>
                      </div>
                      <div className="relative flex-shrink-0">
                        <div className="w-3 h-3 rounded-full bg-[#C4A882] mt-1.5 relative z-10" />
                      </div>
                      <div className="pb-8">
                        <p className="font-body text-[#999999] text-sm leading-relaxed">{m.event}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#F9F7F4] text-center">
        <div className="container-custom">
          <ScrollReveal>
            <p className="section-label">Hợp tác cùng chúng tôi</p>
            <h2 className="section-title mb-6 max-w-2xl mx-auto">
              Sẵn sàng bắt đầu dự án của bạn?
            </h2>
            <p className="section-subtitle max-w-xl mx-auto mb-8">
              Liên hệ ngay để nhận tư vấn miễn phí và khám phá cách Hoàng Kim có thể biến ý tưởng của bạn thành hiện thực.
            </p>
            <Link to="/lien-he" className="btn-primary">
              Liên hệ ngay
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  );
}
