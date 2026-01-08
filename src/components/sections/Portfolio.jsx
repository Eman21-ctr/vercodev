import React from 'react';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

const Portfolio = () => {
    const projects = [
        {
            title: "Thangun Afa",
            desc: "Sistem Manajemen Kelompok Tani unggulan dengan fitur monitoring stok dan distribusi.",
            img: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800",
            category: "Custom Dev",
            tech: ["React", "Firebase", "Tailwind"]
        },
        {
            title: "Mahkota Laundry",
            desc: "Aplikasi kasir laundry mobile-first dengan cetak struk thermal dan laporan otomatis.",
            img: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&q=80&w=800",
            category: "SaaS",
            tech: ["Vite", "Supabase", "PWA"]
        },
        {
            title: "Kasir UMKM",
            desc: "Sistem POS multifungsi untuk berbagai toko retail, kini hadir lebih canggih.",
            img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c02?auto=format&fit=crop&q=80&w=800",
            category: "Coming Soon",
            tech: ["Next.js", "PostgreSQL"]
        }
    ];

    return (
        <section id="portfolio" className="py-12 bg-white">
            <div className="section-container">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                            Project yang Sudah Kami Kerjakan
                        </h2>
                        <p className="mt-4 text-lg text-gray-600">
                            Lihat bagaimana kami membantu bisnis lokal bertransformasi ke ranah digital.
                        </p>
                    </div>
                    <button className="btn-secondary whitespace-nowrap">Lihat Semua Project</button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden rounded-2xl mb-6 shadow-md aspect-video">
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button className="bg-white p-3 rounded-full text-primary-500 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                        <ArrowTopRightOnSquareIcon className="w-6 h-6" />
                                    </button>
                                </div>
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-gray-900 shadow-sm">
                                        {project.category}
                                    </span>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary-500 transition-colors">{project.title}</h3>
                            <p className="text-gray-600 mb-4 line-clamp-2">
                                {project.desc}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="text-[10px] uppercase tracking-wider font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
