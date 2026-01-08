import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

const Solution = () => {
    const solutions = [
        {
            title: "Aplikasi Custom Sesuai Kebutuhan",
            desc: "Dibuat khusus untuk usaha kamu. Fitur yang dibutuhkan saja, gak ada yang gak kepake. Workflow jadi lebih efisien.",
            img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
            features: ["Workflow unik kamu", "Design branding sendiri", "Tanpa bloatware"]
        },
        {
            title: "Harga Terjangkau Mulai 2.5 Juta",
            desc: "Sistem one-time payment yang bersahabat. Atau langganan super murah cuma 50-99rb/bulan. Tanpa biaya tersembunyi.",
            img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800",
            features: ["One-time payment", "Opsional langganan murah", "Gratis update ringan"],
            reverse: true
        },
        {
            title: "Support Lokal Fast Response",
            desc: "WA langsung sama developer. Bahasa Indonesia, mengerti konteks bisnis lokal, dan siap bantu kendala teknis kapanpun.",
            img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800",
            features: ["Direct WA support", "Bahasa Indonesia", "Saran pengembangan digital"]
        }
    ];

    return (
        <section id="solusi" className="py-12 bg-white overflow-hidden">
            <div className="section-container">
                <div className="space-y-16 lg:space-y-24">
                    {solutions.map((item, idx) => (
                        <div key={idx} className={`flex flex-col lg:flex-row gap-16 items-center ${item.reverse ? 'lg:flex-row-reverse' : ''}`}>
                            <motion.div
                                initial={{ opacity: 0, x: item.reverse ? 50 : -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex-1"
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-sm font-bold mb-6">
                                    <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
                                    Solusi Pintar
                                </div>
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">{item.title}</h2>
                                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                    {item.desc}
                                </p>
                                <div className="space-y-4">
                                    {item.features.map((feature, fidx) => (
                                        <div key={fidx} className="flex items-center gap-3">
                                            <CheckCircleIcon className="w-6 h-6 text-primary-500" />
                                            <span className="font-semibold text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="flex-1 w-full"
                            >
                                <div className="relative">
                                    <div className="absolute -inset-4 bg-primary-500/10 blur-2xl rounded-3xl"></div>
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="relative w-full rounded-2xl shadow-xl border border-gray-100 object-cover aspect-video"
                                    />
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Solution;
