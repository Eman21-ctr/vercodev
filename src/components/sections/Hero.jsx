import React from 'react';
import { ChevronRightIcon, StarIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative pt-24 pb-12 overflow-hidden bg-gradient-to-b from-primary-50 to-white">
            <div className="section-container relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                            Digitalisasi UMKM <br />
                            <span className="text-primary-500">Tanpa Ribet,</span> <br />
                            Tanpa Mahal
                        </h1>
                        <p className="mt-6 text-xl text-gray-600 leading-relaxed max-w-xl">
                            Aplikasi custom untuk operasional usaha kamu mulai dari Rp 2.5 juta.
                            Satu kali bayar, selamanya milik kamu.
                        </p>

                        <div className="mt-10 flex flex-col sm:flex-row gap-4">
                            <a href="#konsultasi" className="btn-primary text-lg px-8 py-4">
                                Konsultasi Gratis <ChevronRightIcon className="w-6 h-6" />
                            </a>
                            <a href="#portfolio" className="btn-secondary text-lg px-8 py-4">
                                Lihat Portfolio
                            </a>
                        </div>

                        <div className="mt-12 flex items-center gap-4">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="avatar" />
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div className="flex text-yellow-500">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <StarIcon key={i} className="w-5 h-5" />
                                    ))}
                                </div>
                                <p className="text-sm text-gray-600">
                                    <span className="font-bold">"Aplikasi kasir dari verco.dev bantu usaha saya!"</span> - Budi, Toko Berkah
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-primary-500/10 blur-3xl rounded-full"></div>
                        <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                            <div className="bg-gray-100 border-b border-gray-200 p-4 flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="aspect-[4/3] bg-gray-50 flex items-center justify-center p-8">
                                {/* Visual placeholder for the app screenshot */}
                                <div className="w-full h-full bg-white rounded-xl shadow-lg border border-gray-100 p-4 flex flex-col gap-4">
                                    <div className="w-1/3 h-4 bg-gray-100 rounded"></div>
                                    <div className="grid grid-cols-3 gap-4 h-full">
                                        <div className="col-span-2 bg-primary-50 rounded-lg border border-primary-100 flex flex-col p-4 gap-2">
                                            <div className="w-1/2 h-3 bg-primary-200 rounded"></div>
                                            <div className="w-full grow bg-white rounded shadow-sm"></div>
                                        </div>
                                        <div className="bg-gray-50 rounded-lg border border-gray-100 p-2 flex flex-col gap-2">
                                            <div className="w-full h-2 bg-gray-200 rounded"></div>
                                            <div className="w-full h-2 bg-gray-200 rounded"></div>
                                            <div className="w-full h-2 bg-gray-200 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
