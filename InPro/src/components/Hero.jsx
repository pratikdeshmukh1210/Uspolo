import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    // const banners = [
    //     {
    //         id: 1,
    //         image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    //         title: "Super Sale",
    //         subtitle: "Up to 50% Off on all collections",
    //         color: "bg-rose-500"
    //     },
    //     {
    //         id: 2,
    //         image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop",
    //         title: "New Arrivals",
    //         subtitle: "Check out the latest trends",
    //         color: "bg-indigo-500"
    //     },
    //     {
    //         id: 3,
    //         image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop",
    //         title: "Winter Collection",
    //         subtitle: "Stay warm in style",
    //         color: "bg-teal-500"
    //     }
    // ];
    const banners = [
    {
        id: 4,
        image: "https://uspoloassn.in/cdn/shop/files/Live_the_Legacy_Desktop.jpg?v=1770024671",
        title: "Summer Sale",
        subtitle: "Up to 70% Off on Summer Collection",
        color: "bg-orange-500"
    },
    {
        id: 5,
        image: "https://uspoloassn.in/cdn/shop/files/DEKSTOP_BANNER_1.png?v=1770876038",
        title: "Street Style",
        subtitle: "Latest Urban Fashion Trends",
        color: "bg-purple-500"
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fGZpdG5lc3N8ZW58MHx8MHx8fDA%3D",
        title: "Fitness Gear",
        subtitle: "Premium Activewear Collection",
        color: "bg-emerald-500"
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2070&auto=format&fit=crop",
        title: "Premium Denim",
        subtitle: "Authentic Jeans & Jackets",
        color: "bg-blue-600"
    },
    {
        id: 8,
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=2070&auto=format&fit=crop",
        title: "Formal Collection",
        subtitle: "Elevate Your Office Look",
        color: "bg-gray-700"
    },
    {
        id: 9,
        image: "https://images.unsplash.com/photo-1647221598520-ce1d0da89985?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zmxhc2glMjBzYWxlfGVufDB8fDB8fHww",
        title: "Flash Sale",
        subtitle: "24 Hours Only - 60% Off",
        color: "bg-red-500"
    },
    {
        id: 10,
        image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=2070&auto=format&fit=crop",
        title: "New Season",
        subtitle: "Discover Autumn Essentials",
        color: "bg-amber-500"
    },
    {
        id: 11,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2070&auto=format&fit=crop",
        title: "Luxury Line",
        subtitle: "Exclusive Designer Pieces",
        color: "bg-rose-600"
    },
    {
        id: 12,
        image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=2070&auto=format&fit=crop",
        title: "Buy 1 Get 1",
        subtitle: "Limited Time Offer",
        color: "bg-lime-500"
    },
    {
        id: 13,
        image: "https://plus.unsplash.com/premium_photo-1723478493257-a191ab345ee6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8VG9wJTIwUGlja3xlbnwwfHwwfHx8MA%3D%3D",
        title: "Top Picks",
        subtitle: "Best Sellers This Week",
        color: "bg-cyan-500"
    }
];


    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % banners.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [banners.length]);

    return (
        <div className="relative w-full h-[500px] overflow-hidden group">
            <div
                className="w-full h-full flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
                {banners.map((banner) => (
                    <div key={banner.id} className="w-full h-full flex-shrink-0 relative">
                        <img
                            src={banner.image}
                            alt={banner.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white text-center p-4">
                            <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg animate-fade-in-up">{banner.title}</h2>
                            <p className="text-xl md:text-2xl mb-8 drop-shadow-md animate-fade-in-up delay-100">{banner.subtitle}</p>
                            <Link
                                to="/home"
                                className={`${banner.color} hover:opacity-90 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg animate-fade-in-up delay-200`}
                            >
                                Shop Now
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Dots */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {banners.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80'
                            }`}
                    />
                ))}
            </div>

            {/* Arrows */}
            <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
                &#10094;
            </button>
            <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
                &#10095;
            </button>
        </div>
    );
};

export default Hero;
