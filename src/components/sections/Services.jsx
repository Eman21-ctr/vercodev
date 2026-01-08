import React from 'react';
import { CodeBracketIcon, RocketLaunchIcon, LightBulbIcon, ChevronRightIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

const Services = () => {
    const services = [
        {
            icon: CodeBracketIcon,
            title: 'Custom Development',
            features: ['Aplikasi dibuat khusus', 'Source code milik kamu', 'Unlimited revisi'],
            suitable: 'Usaha dengan workflow unik',
            price: 'Mulai 2.5 Juta',
            cta: 'Konsultasi Gratis',
            color: 'border-orange-200'
        },
        {
            icon: RocketLaunchIcon,
            title: 'SaaS Ready-to-Use',
            features: ['Langsung pakai', 'Update otomatis', 'Support included'],
            suitable: 'Kasir, Laundry, Salon, Rental',
            price: 'Mulai 50rb/bln',
            cta: 'Lihat Demo',
            color: 'border-emerald-200 bg-emerald-50/30'
        },
        {
            icon: LightBulbIcon,
            title: 'Konsultasi Digital',
            features: ['30 Menit session', 'Analisa kebutuhan', 'Rekomendasi solusi'],
            suitable: 'Yang bingung mulai dari mana',
            price: 'Gratis',
            cta: 'Book Sekarang',
            color: 'border-blue-200'
        }
    ];

    return (
        <section id="layanan" className="py-12 bg-gray-50">
            <div className="section-container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                        Layanan Kami
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Pilih paket yang paling sesuai dengan skala dan kebutuhan bisnis kamu saat ini.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className={`p-8 bg-white rounded-3xl border-2 ${service.color} shadow-sm flex flex-col`}
                        >
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                                <service.icon className="w-6 h-6 text-primary-500" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                            <ul className="space-y-3 mb-8 grow">
                                {service.features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-2 text-gray-600">
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <div className="pt-6 border-t border-gray-100">
                                <p className="text-sm text-gray-500 mb-1">Cocok untuk:</p>
                                <p className="font-semibold text-gray-900 mb-4">{service.suitable}</p>
                                <p className="text-xl font-extrabold text-primary-600 mb-6">{service.price}</p>
                                <a href="#konsultasi" className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${idx === 1 ? 'bg-primary-500 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                                    {service.cta} <ChevronRightIcon className="w-5 h-5" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
