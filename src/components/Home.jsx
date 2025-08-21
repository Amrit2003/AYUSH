import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import i1 from '../assets/1.jpg'
import i2 from '../assets/2.jpg'
import i3 from '../assets/3.jpg'



function Home() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const images = [
        i1,
        i2,
        i3,
    ];
    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    };
    const prevImage = () => {
        setCurrentImageIndex(
            (prevIndex) => (prevIndex - 1 + images.length) % images.length
        );
    };
    useEffect(() => {
        const interval = setInterval(nextImage, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="container mx-auto mt-6 min-h-screen">
            <main className="p-4 bg-white shadow-md">
                <div className="relative mb-8">
                    <div className="overflow-hidden h-64">
                        {images.map((src, index) => (
                            <img
                                key={index}
                                src={src}
                                alt={`Slide ${index + 1}`}
                                className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-500 ease-in-out ${
                                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                                }`}
                            />
                        ))}
                        <div className="absolute top-12 left-4 z-20">
                            <h1 className="text-6xl font-extrabold text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                                Ayush Startup Portal
                            </h1>
                        </div>
                    </div>
                    <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full z-10"
                    >
                        <FaChevronLeft className="text-gray-800" />
                    </button>
                    <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full z-10"
                    >
                        <FaChevronRight className="text-gray-800" />
                    </button>
                </div>

                <h2 className="text-xl font-semibold text-[#000080] mb-4">
                    Welcome to Ayush Portal
                </h2>
                <p className="text-lg mb-4">
                    The Ministry of Ayush was formed on 9th November 2014 to
                    ensure the optimal development and propagation of AYUSH
                    systems of health care.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
                    <div className="bg-[#FF9933] p-4 text-white rounded">
                        <h3 className="font-bold mb-2">Ayurveda</h3>
                        <p>
                            Ancient Indian system of natural and holistic
                            medicine.
                        </p>
                    </div>
                    <div className="bg-[#138808] p-4 text-white rounded">
                        <h3 className="font-bold mb-2">Yoga</h3>
                        <p>
                            A group of physical, mental, and spiritual
                            practices.
                        </p>
                    </div>
                    <div className="bg-[#000080] p-4 text-white rounded">
                        <h3 className="font-bold mb-2">Unani</h3>
                        <p>
                            Traditional medicine system with roots in ancient
                            Greek medicine.
                        </p>
                    </div>
                    <div className="bg-[#800080] p-4 text-white rounded">
                        <h3 className="font-bold mb-2">Siddha</h3>
                        <p>
                            Traditional Tamil system of medicine from ancient India.
                        </p>
                    </div>
                    <div className="bg-[#4B0082] p-4 text-white rounded">
                        <h3 className="font-bold mb-2">Homeopathy</h3>
                        <p>
                            Alternative medicine based on the principle of similars.
                        </p>
                    </div>
                </div>

                <div className="mt-8 bg-blue-50 p-6 rounded-lg">
                    <h2 className="text-2xl font-bold text-blue-800 mb-4">Startup & Investment Platform</h2>
                    <p className="text-lg text-gray-700 mb-6">
                        Our portal serves as a dynamic platform connecting innovative AYUSH startups with potential investors. We facilitate growth and collaboration in the traditional medicine sector through:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-4 rounded-lg shadow">
                            <h3 className="font-bold text-blue-600 mb-2">For Startups</h3>
                            <p className="text-gray-600">Register your AYUSH startup, showcase your innovation, and connect with investors to fuel your growth.</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow">
                            <h3 className="font-bold text-green-600 mb-2">For Investors</h3>
                            <p className="text-gray-600">Discover promising AYUSH startups, review their profiles, and make informed investment decisions.</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow">
                            <h3 className="font-bold text-purple-600 mb-2">Collaboration</h3>
                            <p className="text-gray-600">A secure platform for startups and investors to interact, negotiate, and grow together in the AYUSH sector.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Home;
