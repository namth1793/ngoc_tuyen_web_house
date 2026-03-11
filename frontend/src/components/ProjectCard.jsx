import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, index = 0 }) {
  const categoryLabel = project.category === 'architecture' ? 'Kiến trúc' : 'Nội thất';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/du-an/${project.slug}`} className="group block">
        <div className="project-img-wrapper relative overflow-hidden bg-gray-100" style={{ aspectRatio: '4/3' }}>
          <img
            src={project.cover_image}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex flex-col justify-end p-6">
            <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="text-xs text-[#C4A882] tracking-[0.25em] uppercase font-body font-medium block mb-1">
                {categoryLabel}
              </span>
              <h3 className="font-heading text-white text-xl leading-tight mb-1">
                {project.title}
              </h3>
              <p className="text-white/70 text-sm font-body">{project.location}</p>
              <div className="flex items-center gap-3 mt-3 text-white/60 text-xs font-body">
                {project.area && <span>{project.area}</span>}
                {project.area && project.year && <span>·</span>}
                {project.year && <span>{project.year}</span>}
              </div>
            </div>
          </div>
          {project.featured && (
            <div className="absolute top-4 left-4">
              <span className="bg-[#C4A882] text-white text-xs px-3 py-1 font-body tracking-wider uppercase">
                Nổi bật
              </span>
            </div>
          )}
        </div>
        <div className="pt-4 pb-2">
          <span className="text-xs text-[#C4A882] tracking-[0.2em] uppercase font-body block mb-1">
            {categoryLabel} {project.year && `· ${project.year}`}
          </span>
          <h3 className="font-heading text-[#1A1A1A] text-lg group-hover:text-[#C4A882] transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-[#999999] text-sm font-body mt-0.5">{project.location}</p>
        </div>
      </Link>
    </motion.div>
  );
}
