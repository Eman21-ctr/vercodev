import React, { useState } from 'react';
import { CheckIcon, FireIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(false);

    const plans = [
        {
            name: 'STARTER',
            price: isAnnual ? '450rb' : '50rb',
            period: isAnnual ? '/tahun' : '/bulan',
            desc: 'Cocok untuk usaha baru mulai yang butuh sistem basic.',
            features: ['1 User Account', 'Basic Sales Report', 'WhatsApp Support', 'Cloud Storage', 'PWA Support'],
            cta: 'Pilih Starter',
            popular: false
        },
        {
            name: 'BUSINESS',
            price: isAnnual ? '950rb' : '99rb',
            period: isAnnual ? '/tahun' : '/bulan',
            desc: 'Solusi lengkap untuk bisnis yang sedang berkembang.',
            features: ['5 User Accounts', 'Advanced Analytics', 'Priority Support', 'Custom Branding', 'Export to Excel', 'Multiple Outlets'],
            cta: 'Pilih Business',
            popular: true
        },
        {
            name: 'CUSTOM',
            price: 'Nego',
            period: '',
            desc: 'Sistem dibuat dari nol khusus untuk workflow unik Anda.',
            features: ['Unlimited Users', 'Dedicated Support', 'On-premise / Private Cloud', 'SLA Guarantee', 'Source Code Access', 'Integrasi API'],
            cta: 'Hubungi Kami',
            popular: false
        }
    ];

    return (
        <section id="harga" className="py-12 bg-gray-50 overflow-hidden">
            <div className="section-container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                        Pilihan Paket Terjangkau
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 mb-8">
                        Transparan tanpa biaya tersembunyi. Mulai digitalisasi hari ini.
                    </p>

                    <div className="flex items-center justify-center gap-4">
                        <span className={`text-sm font-bold ${!isAnnual ? 'text-gray-900' : 'text-gray-400'}`}>Bulanan</span>
                        <button
                            onClick={() => setIsAnnual(!isAnnual)}
                            className="w-14 h-7 bg-gray-200 rounded-full relative p-1 transition-colors hover:bg-gray-300"
                        >
                            <motion.div
                                animate={{ x: isAnnual ? 28 : 0 }}
                                className="w-5 h-5 bg-primary-500 rounded-full shadow-sm"
                            />
                        </button>
                        <span className={`text-sm font-bold ${isAnnual ? 'text-gray-900' : 'text-gray-400'}`}>Tahunan <span className="text-primary-500 text-xs">(Hemat 20%)</span></span>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`relative p-8 rounded-3xl bg-white border-2 flex flex-col ${plan.popular ? 'border-primary-500 shadow-xl' : 'border-gray-100 shadow-sm'}`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                                    <FireIcon className="w-3 h-3" /> MOST POPULAR
                                </div>
                            )}
                            <div className="mb-8">
                                <h3 className="text-sm font-extrabold tracking-widest text-primary-600 mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                                    <span className="text-gray-500 font-medium">{plan.period}</span>
                                </div>
                                <p className="mt-4 text-gray-600 text-sm leading-relaxed">{plan.desc}</p>
                            </div>

                            <div className="space-y-4 mb-8 grow">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckIcon className="w-5 h-5 text-primary-500" />
                                        <span className="text-gray-700 text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <a href="#konsultasi" className={`w-full py-4 rounded-xl font-bold transition-all text-center ${plan.popular ? 'bg-primary-500 text-white shadow-lg hover:bg-primary-600' : 'border-2 border-gray-200 text-gray-700 hover:border-primary-500 hover:text-primary-500'}`}>
                                {plan.cta}
                            </a>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-500">
                            <CheckIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-lg">Butuh Custom Development?</h4>
                            <p className="text-gray-600">Aplikasi dibuat satu kali, milik Anda selamanya. Mulai 2.5 Juta.</p>
                        </div>
                    </div>
                    <a href="#konsultasi" className="btn-primary px-8">Konsultasi Gratis Sekarang</a>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
