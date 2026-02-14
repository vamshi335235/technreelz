const mongoose = require('mongoose');
const Service = require('./models/Service');
const Work = require('./models/Work');
const Hero = require('./models/Hero');
require('dotenv').config();

const services = [
    {
        title: "Web Development",
        description: "Custom business websites, ecommerce platforms & landing pages.",
        icon: "fa-solid fa-code",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1200",
        fallbackImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1200"
    },
    {
        title: "App Development",
        description: "Scalable Android & iOS applications tailored for your brand.",
        icon: "fa-solid fa-mobile-screen",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1200",
        fallbackImage: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1200"
    },
    {
        title: "Promotions",
        description: "Influencer marketing, brand campaigns & targeted ads.",
        icon: "fa-solid fa-bullhorn",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200",
        fallbackImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200"
    },
    {
        title: "Reels / Content",
        description: "Instagram Reels, YouTube Shorts & Full-Length Video Production.",
        icon: "fa-solid fa-video",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200",
        fallbackImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200"
    },
    {
        title: "Events",
        description: "Corporate events, brand launches & social event management.",
        icon: "fa-solid fa-calendar-check",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
        fallbackImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200"
    },
    {
        title: "Photography",
        description: "Weddings, Haldi, Product Shoots & Professional Brand Photography.",
        icon: "fa-solid fa-camera",
        image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200",
        fallbackImage: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200"
    }
];

const works = [
    // WEBSITES
    {
        title: "Fashion Boutique Store",
        description: "A premium e-commerce experience for a local fashion brand with 50% sales boost.",
        category: "web",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
        link: "https://fashionboutique-demo.netlify.app",
        isVideo: false
    },
    {
        title: "Corporate Portfolio",
        description: "Sleek and modern portfolio website for a consulting firm in Hitech City.",
        category: "web",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
        link: "https://corporate-portfolio-demo.netlify.app",
        isVideo: false
    },
    {
        title: "Restaurant Website",
        description: "Beautiful restaurant website with online ordering and table reservations.",
        category: "web",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200",
        link: "https://restaurant-demo.netlify.app",
        isVideo: false
    },

    // APPS - Show phone mockups with app interfaces
    {
        title: "Food Delivery App",
        description: "Hyper-local food delivery app with real-time tracking and 10k+ downloads.",
        category: "app",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200",
        link: "https://play.google.com/store",
        isVideo: false
    },
    {
        title: "Health & Fitness App",
        description: "Personalized workout and diet plan application with AI recommendations.",
        category: "app",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1200",
        link: "https://apps.apple.com",
        isVideo: false
    },
    {
        title: "E-Learning Platform",
        description: "Interactive online learning app with live classes and course management.",
        category: "app",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=1200",
        link: "https://play.google.com/store",
        isVideo: false
    },

    // PROMOTIONS
    {
        title: "Startup Launch Promo",
        description: "High-energy promotional campaign reaching 500k+ audience across social media.",
        category: "promo",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200",
        link: "https://instagram.com/technreelz",
        isVideo: false
    },
    {
        title: "Influencer Collaboration",
        description: "Strategic partnership campaign with top lifestyle influencers in Hyderabad.",
        category: "promo",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1200",
        link: "https://instagram.com/technreelz",
        isVideo: false
    },
    {
        title: "Brand Awareness Campaign",
        description: "Multi-platform digital marketing campaign with 2M+ impressions.",
        category: "promo",
        image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&q=80&w=1200",
        link: "https://instagram.com/technreelz",
        isVideo: false
    },

    // REELS - Show video production/content creation
    {
        title: "Viral Coffee Reel",
        description: "Cinematic reel for a new cafe that went viral with 2M+ views on Instagram.",
        category: "reels",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1200",
        link: "https://instagram.com/reel/demo",
        isVideo: true,
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        title: "Tech Expo Coverage",
        description: "Full event coverage reel for a major tech conference with 500+ attendees.",
        category: "reels",
        image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200",
        link: "https://youtube.com/@technreelz",
        isVideo: true,
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        title: "Product Launch Reel",
        description: "Dynamic product showcase reel for a tech startup's flagship product.",
        category: "reels",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200",
        link: "https://youtube.com/@technreelz",
        isVideo: true,
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },

    // EVENTS - Show event photography/coverage
    {
        title: "Annual Corporate Gala",
        description: "Photography and videography for a multinational company's annual meet.",
        category: "events",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
        link: "https://technreelz.com/portfolio/corporate-gala",
        isVideo: false
    },
    {
        title: "Music Festival",
        description: "Vibrant and energetic coverage of a local music festival with 5000+ attendees.",
        category: "events",
        image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80&w=1200",
        link: "https://technreelz.com/portfolio/music-fest",
        isVideo: false
    },
    {
        title: "Product Launch Event",
        description: "Complete event management and coverage for a major tech product launch.",
        category: "events",
        image: "https://images.unsplash.com/photo-1540575861501-7ad0582373f2?auto=format&fit=crop&q=80&w=1200",
        link: "https://technreelz.com/portfolio/product-launch",
        isVideo: false
    },

    // PHOTOGRAPHY - Show professional photography work
    {
        title: "Luxury Wedding",
        description: "Candid and cinematic shots from a royal destination wedding in Udaipur.",
        category: "photo",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200",
        link: "https://technreelz.com/portfolio/luxury-wedding",
        isVideo: false
    },
    {
        title: "Product Photography",
        description: "High-quality studio product shoots for an e-commerce brand's catalog.",
        category: "photo",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200",
        link: "https://technreelz.com/portfolio/product-photos",
        isVideo: false
    },
    {
        title: "Fashion Photoshoot",
        description: "Editorial fashion photography for a luxury clothing brand's new collection.",
        category: "photo",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200",
        link: "https://technreelz.com/portfolio/fashion-shoot",
        isVideo: false
    }
];

const heroSlides = [
    {
        title: "Offline Today,",
        subtitle: "Online Tomorrow",
        highlight: "Scale",
        description: "From local stores to pan-India reach — websites, apps, and online solutions to scale your business.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200",
        tags: ["High-Scale Web", "Enterprise Apps", "Cloud Architecture"],
        category: "websites",
        order: 1
    },
    {
        title: "Boost Your Business",
        subtitle: "Visibility",
        highlight: "Targeted",
        description: "Targeted promotions for interior, clothing, and every type of business — get noticed by your ideal audience.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
        tags: ["Digital Ads", "Niche Growth", "Market Reach"],
        category: "reels",
        order: 2
    },
    {
        title: "Viral Reels &",
        subtitle: "Video Content",
        highlight: "Viral",
        description: "High-quality Instagram reels, YouTube shorts, and full videos — create social media fame and engagement for your brand.",
        image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1200",
        tags: ["Instagram Reels", "YouTube Shorts", "Brand Engagement"],
        category: "reels",
        order: 3
    },
    {
        title: "Capture Every",
        subtitle: "Moment",
        highlight: "Preserve",
        description: "Professional photography and event coverage — from weddings to product shoots, we make every moment memorable.",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200",
        tags: ["Grand Weddings", "Product Shoots", "Event Coverage"],
        category: "photography",
        order: 4
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/technreelz');
        console.log('✅ Connected to MongoDB');

        await Service.deleteMany({});
        await Service.insertMany(services);
        console.log('✅ Services seeded with HD images');

        await Work.deleteMany({});
        await Work.insertMany(works);
        console.log('✅ Portfolio seeded with contextual HD images and live links');
        console.log(`📊 Total projects: ${works.length}`);

        await Hero.deleteMany({});
        await Hero.insertMany(heroSlides);
        console.log('✅ Hero Banner slides seeded');

        mongoose.connection.close();
    } catch (err) {
        console.error('❌ Error:', err);
    }
};

seedDB();
