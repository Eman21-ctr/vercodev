import React, { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
    const faqs = [
        {
            q: "Berapa lama proses development?",
            a: "Untuk custom application, biasanya memakan waktu 4-6 minggu tergantung kompleksitas fitur. Sedangkan untuk SaaS ready-to-use bisa langsung digunakan hari ini!"
        },
        {
            q: "Apakah source code milik saya?",
            a: "Ya! Untuk layanan Custom Development, source code sepenuhnya menjadi milik Anda setelah pelunasan. Kami akan memberikan file source code dan dokumentasinya."
        },
        {
            q: "Bagaimana sistem pembayaran?",
            a: "Kami mendukung sistem one-time payment (bayar sekali selamanya) untuk custom dev, atau sistem langganan bulanan/tahunan yang sangat terjangkau."
        },
        {
            q: "Apakah ada biaya maintenance?",
            a: "Untuk paket SaaS, maintenance sudah termasuk. Untuk Custom Development, kami berikan gratis maintenance selama 3-6 bulan pertama."
        },
        {
            q: "Bisa request fitur tambahan di kemudian hari?",
            a: "Sangat bisa! Aplikasi kami dirancang modular sehingga mudah untuk dikembangkan lebih lanjut seiring pertumbuhan bisnis Anda."
        }
    ];

    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section className="py-12 bg-gray-50">
            <div className="section-container max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                        Pertanyaan yang Sering Ditanya
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Masih ada yang bingung? Cek jawaban di bawah atau hubungi kami langsung.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <div key={idx} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                            <button
                                onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-bold text-gray-900 text-lg">{faq.q}</span>
                                <ChevronDownIcon className={`w-6 h-6 text-primary-500 transition-transform ${activeIndex === idx ? 'rotate-180' : ''}`} />
                            </button>
                            <AnimatePresence>
                                {activeIndex === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-8 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
