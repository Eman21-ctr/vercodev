import React from 'react';
import { ChevronRightIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

const CTA = () => {
    return (
        <section id="kontak" className="py-12 bg-white">
            <div className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative bg-gradient-to-br from-primary-600 to-primary-800 rounded-[3rem] p-12 sm:p-20 overflow-hidden text-center text-white"
                >
                    {/* Decorative elements */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl sm:text-6xl font-extrabold mb-8 leading-tight">
                            Siap Digitalisasi Usaha Kamu?
                        </h2>
                        <p className="text-xl sm:text-2xl text-primary-50 mb-12 leading-relaxed">
                            Dapatkan konsultasi gratis 30 menit untuk analisa kebutuhan dan rekomendasi solusi teknologi terbaik untuk bisnis kamu.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <a href="#konsultasi" className="bg-white text-primary-700 px-10 py-5 rounded-2xl font-extrabold text-xl shadow-2xl hover:bg-primary-50 transition-all flex items-center gap-3">
                                Mulai Konsultasi Gratis <ChevronRightIcon className="w-6 h-6" />
                            </a>
                            <a href="https://wa.me/6285704519549" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white font-bold text-lg hover:text-primary-200 transition-colors">
                                <ChatBubbleLeftRightIcon className="w-6 h-6" /> Hubungi via WhatsApp
                            </a>
                        </div>

                        <div className="mt-12 inline-flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                            <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
                            Tersisa 8 slot konsultasi gratis minggu ini
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
