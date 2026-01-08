import React from 'react';
import { DocumentTextIcon, BanknotesIcon, ChartBarIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

const Problem = () => {
    const problems = [
        {
            icon: DocumentTextIcon,
            title: 'Pencatatan Manual Ribet',
            desc: 'Nota hilang, stok ngaco, lupa piutang, dan rawan kesalahan hitung yang merugikan usaha.',
            color: 'bg-orange-100 text-orange-600'
        },
        {
            icon: BanknotesIcon,
            title: 'Software Mahal',
            desc: 'Sistem yang ada bikin boncos karena harus bayar langganan ratusan ribu tiap bulan selamanya.',
            color: 'bg-emerald-100 text-emerald-600'
        },
        {
            icon: ChartBarIcon,
            title: 'Laporan Susah',
            desc: 'Bikin laporan bulanan dari Excel ribet dan makan waktu. Gak tahu usaha untung atau rugi.',
            color: 'bg-blue-100 text-blue-600'
        }
    ];

    return (
        <section id="masalah" className="bg-gray-50 py-12">
            <div className="section-container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                        Kenapa UMKM Butuh Aplikasi Custom?
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Masalah klasik yang sering menghambat pertumbuhan bisnis kamu jika masih pakai cara lama.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {problems.map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
                        >
                            <div className={`w-14 h-14 ${item.color} rounded-xl flex items-center justify-center mb-6`}>
                                <item.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Problem;
