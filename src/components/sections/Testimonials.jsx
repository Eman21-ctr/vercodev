import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

const Testimonials = () => {
    const testimonials = [
        {
            name: "Budi",
            business: "Owner Toko Berkah",
            quote: "Aplikasi kasir dari verco.dev benar-benar bantu usaha saya lebih efisien. Stok gak pernah ngaco lagi!",
            img: "https://i.pravatar.cc/150?u=budi"
        },
        {
            name: "Siti",
            business: "Owner Salon Cantik",
            quote: "Harga sangat terjangkau untuk UMKM seperti saya. Kualitas aplikasinya mewah dan gampang dipakai.",
            img: "https://i.pravatar.cc/150?u=siti"
        },
        {
            name: "Agus",
            business: "Kelompok Tani Maju",
            quote: "Custom development-nya juara. Fiturnya pas banget sama yang kita butuhkan, gak ribet sama sekali.",
            img: "https://i.pravatar.cc/150?u=agus"
        }
    ];

    return (
        <section className="py-12 bg-white">
            <div className="section-container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                        Kata Mereka yang Sudah Pakai
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Kepercayaan klien adalah motivasi terbesar kami untuk terus memberikan yang terbaik.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col"
                        >
                            <div className="flex text-yellow-500 mb-6">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <StarIcon key={i} className="w-5 h-5" />
                                ))}
                            </div>
                            <p className="text-gray-700 italic mb-8 grow">
                                "{item.quote}"
                            </p>
                            <div className="flex items-center gap-4">
                                <img src={item.img} alt={item.name} className="w-12 h-12 rounded-full border-2 border-primary-500" />
                                <div>
                                    <h4 className="font-bold text-gray-900 leading-none">{item.name}</h4>
                                    <p className="text-xs text-gray-500 mt-1">{item.business}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
