import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRightIcon, ChevronLeftIcon, CheckCircleIcon, PaperAirplaneIcon } from '@heroicons/react/24/solid';

const ConsultationForm = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        businessName: '',
        whatsapp: '',
        email: '',
        businessType: '',
        duration: '',
        teamSize: '',
        neededApp: [],
        problem: '',
        budget: '',
        timeline: '',
        notes: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleCheckboxChange = (val) => {
        const updated = formData.neededApp.includes(val)
            ? formData.neededApp.filter(i => i !== val)
            : [...formData.neededApp, val];
        setFormData({ ...formData, neededApp: updated });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Format message for WhatsApp
        const message = `*KONSULTASI GRATIS VERCO.DEV*%0A%0A` +
            `*Data Diri:*%0A` +
            `- Nama: ${formData.name}%0A` +
            `- Usaha: ${formData.businessName}%0A` +
            `- WA: ${formData.whatsapp}%0A` +
            `- Email: ${formData.email || '-'}%0A%0A` +
            `*Tentang Bisnis:*%0A` +
            `- Jenis: ${formData.businessType}%0A` +
            `- Lama Berdiri: ${formData.duration}%0A` +
            `- Tim: ${formData.teamSize}%0A%0A` +
            `*Kebutuhan:*%0A` +
            `- Aplikasi: ${formData.neededApp.join(', ')}%0A` +
            `- Masalah: ${formData.problem}%0A` +
            `- Budget: ${formData.budget}%0A%0A` +
            `Mohon dibantu rekomendasinya ya Bosku!`;

        const waUrl = `https://wa.me/6285704519549?text=${message}`;

        // Open WhatsApp in new tab
        window.open(waUrl, '_blank');

        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[2rem] p-12 text-center shadow-2xl border border-gray-100 max-w-2xl mx-auto"
            >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-8 text-primary-500">
                    <CheckCircleIcon className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Terima Kasih! 🎉</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    Form kamu sudah kami terima. Kami akan hubungi kamu via WhatsApp dalam 1x24 jam untuk diskusi kebutuhan lebih detail.
                </p>
                <div className="space-y-3 text-left bg-gray-50 p-6 rounded-2xl mb-8">
                    <p className="flex items-center gap-3 text-gray-700 font-medium"><CheckCircleIcon className="w-5 h-5 text-primary-500" /> Diskusi kebutuhan detail</p>
                    <p className="flex items-center gap-3 text-gray-700 font-medium"><CheckCircleIcon className="w-5 h-5 text-primary-500" /> Rekomendasi solusi terbaik</p>
                    <p className="flex items-center gap-3 text-gray-700 font-medium"><CheckCircleIcon className="w-5 h-5 text-primary-500" /> Estimasi harga & timeline</p>
                </div>
                <button
                    onClick={() => { setIsSubmitted(false); setStep(1); }}
                    className="btn-secondary w-full"
                >
                    Kembali ke Homepage
                </button>
            </motion.div>
        );
    }

    return (
        <section id="konsultasi" className="py-12 bg-primary-50/50">
            <div className="section-container max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Mulai Konsultasi Gratis</h2>
                    <p className="text-lg text-gray-600">Langkah awal menuju digitalisasi bisnis UMKM Anda.</p>
                </div>

                <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 sm:p-12 overflow-hidden">
                    {/* Progress Bar */}
                    <div className="flex gap-2 mb-12">
                        {[1, 2, 3].map((s) => (
                            <div
                                key={s}
                                className={`h-2 flex-1 rounded-full transition-all duration-500 ${step >= s ? 'bg-primary-500' : 'bg-gray-100'}`}
                            ></div>
                        ))}
                    </div>

                    <form onSubmit={handleSubmit}>
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold flex items-center gap-3 mb-8">
                                        <span className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center text-sm font-bold">1</span>
                                        Halo! Mari kenalan dulu 👋
                                    </h3>
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700">Nama Lengkap *</label>
                                            <input
                                                type="text" required name="name" value={formData.name} onChange={handleInputChange}
                                                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
                                                placeholder="Contoh: Budi Santoso"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700">Nama Usaha *</label>
                                            <input
                                                type="text" required name="businessName" value={formData.businessName} onChange={handleInputChange}
                                                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
                                                placeholder="Contoh: Toko Berkah"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700">Nomor WhatsApp *</label>
                                            <input
                                                type="tel" required name="whatsapp" value={formData.whatsapp} onChange={handleInputChange}
                                                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
                                                placeholder="0812-xxxx-xxxx"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700">Email (Opsional)</label>
                                            <input
                                                type="email" name="email" value={formData.email} onChange={handleInputChange}
                                                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
                                                placeholder="budi@email.com"
                                            />
                                        </div>
                                    </div>
                                    <button type="button" onClick={nextStep} className="btn-primary w-full py-4 text-lg mt-8">
                                        Lanjut <ChevronRightIcon className="w-6 h-6" />
                                    </button>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold flex items-center gap-3 mb-8">
                                        <span className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center text-sm font-bold">2</span>
                                        Ceritakan tentang usaha kamu
                                    </h3>
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700">Jenis Usaha *</label>
                                            <select
                                                required name="businessType" value={formData.businessType} onChange={handleInputChange}
                                                className="w-full px-5 py-3 rounded-xl border border-gray-100 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none appearance-none bg-white"
                                            >
                                                <option value="">Pilih Jenis Usaha</option>
                                                <option value="Retail">Toko/Retail</option>
                                                <option value="Resto">Warung Makan/Restoran</option>
                                                <option value="Service">Salon/Barbershop/Jasa</option>
                                                <option value="Laundry">Laundry</option>
                                                <option value="Koperasi">Koperasi/Kelompok Usaha</option>
                                                <option value="Other">Lainnya</option>
                                            </select>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="block text-sm font-bold text-gray-700">Lama Usaha Berjalan</label>
                                                <select
                                                    name="duration" value={formData.duration} onChange={handleInputChange}
                                                    className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none appearance-none bg-white"
                                                >
                                                    <option value="">Pilih Durasi</option>
                                                    <option value="&lt;6m">Baru mulai (&lt; 6 bulan)</option>
                                                    <option value="6m-1y">6 bulan - 1 tahun</option>
                                                    <option value="1-3y">1-3 tahun</option>
                                                    <option value="3y+">3+ tahun</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-sm font-bold text-gray-700">Jumlah Karyawan</label>
                                                <select
                                                    name="teamSize" value={formData.teamSize} onChange={handleInputChange}
                                                    className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none appearance-none bg-white"
                                                >
                                                    <option value="">Pilih Jumlah</option>
                                                    <option value="solo">Solo (Hanya saya)</option>
                                                    <option value="2-5">2-5 orang</option>
                                                    <option value="6-10">6-10 orang</option>
                                                    <option value="10+">10+ orang</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 mt-8">
                                        <button type="button" onClick={prevStep} className="btn-secondary px-6">
                                            <ChevronLeftIcon className="w-6 h-6" />
                                        </button>
                                        <button type="button" onClick={nextStep} className="btn-primary grow py-4 text-lg">
                                            Lanjut <ChevronRightIcon className="w-6 h-6" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-bold flex items-center gap-3 mb-8">
                                        <span className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center text-sm font-bold">3</span>
                                        Apa yang kamu butuhkan?
                                    </h3>
                                    <div className="space-y-6">
                                        <div className="space-y-3">
                                            <label className="block text-sm font-bold text-gray-700">Aplikasi apa yang dibutuhkan? (Bisa pilih &gt; 1)</label>
                                            <div className="grid grid-cols-2 gap-3">
                                                {['Kasir/POS', 'Inventory', 'Booking', 'Keuangan', 'CRM', 'Analytics'].map(app => (
                                                    <button
                                                        key={app}
                                                        type="button"
                                                        onClick={() => handleCheckboxChange(app)}
                                                        className={`px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${formData.neededApp.includes(app) ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-100 bg-gray-50 text-gray-500'}`}
                                                    >
                                                        {app}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700">Masalah Utama *</label>
                                            <textarea
                                                required name="problem" value={formData.problem} onChange={handleInputChange}
                                                rows="3"
                                                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none resize-none"
                                                placeholder="Contoh: Pencatatan manual sering salah, stok tidak rapi..."
                                            ></textarea>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-sm font-bold text-gray-700">Budget yang disiapkan *</label>
                                            <select
                                                required name="budget" value={formData.budget} onChange={handleInputChange}
                                                className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none appearance-none bg-white"
                                            >
                                                <option value="">Pilih Estimasi Budget</option>
                                                <option value="&lt;2m">&lt; 2 juta (SaaS Monthly)</option>
                                                <option value="2-5m">2-5 juta (Custom Basic)</option>
                                                <option value="5-10m">5-10 juta (Custom Advanced)</option>
                                                <option value="10m+">10 juta+ (Enterprise)</option>
                                                <option value="unknown">Belum tahu (konsultasi dulu)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 mt-8">
                                        <button type="button" onClick={prevStep} className="btn-secondary px-6">
                                            <ChevronLeftIcon className="w-6 h-6" />
                                        </button>
                                        <button type="submit" className="btn-primary grow py-4 text-lg bg-primary-600 shadow-primary-600/30">
                                            Kirim Sekarang <PaperAirplaneIcon className="w-6 h-6" />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ConsultationForm;
