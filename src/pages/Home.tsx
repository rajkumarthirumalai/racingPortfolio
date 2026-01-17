import { motion } from 'framer-motion';
import { FaFlagCheckered, FaTrophy, FaRoad } from 'react-icons/fa';
import Sponsors from '../components/Sponsors';
import RaceCalendar from '../components/RaceCalendar';
import GalleryPreview from '../components/GalleryPreview';
import './Home.css';

const Home = () => {
    return (
        <div className="home">
            {/* HERO SECTION */}
            <section className="hero">
                <div className="hero-content">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hero-subtitle"
                    >
                        THE FUTURE OF MOTORSPORT
                    </motion.h2>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="hero-title"
                    >
                        VEDHA<span className="text-primary">.</span>
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="hero-actions"
                    >
                        <a href="/about" className="btn btn-primary">Meet the Driver</a>
                        <a href="/gallery" className="btn btn-outline">View Gallery</a>
                    </motion.div>
                </div>

                {/* Abstract Background Elements */}
                <div className="hero-bg-element"></div>
            </section>

            {/* STATS SECTION */}
            <section className="stats-section">
                <div className="container stats-grid">
                    <StatCard icon={<FaFlagCheckered />} number="12" label="Races Started" />
                    <StatCard icon={<FaTrophy />} number="05" label="Podium Finishes" />
                    <StatCard icon={<FaRoad />} number="4" label="Years Experience" />
                </div>
            </section>

            <Sponsors />
            <RaceCalendar />
            <GalleryPreview />

            {/* ABOUT PREVIEW */}
            <section className="about-preview container">
                <div className="about-content">
                    <h2 className="section-title">Driven by <span className="text-primary">Passion</span></h2>
                    <p className="lead-text">
                        Vedha is an emerging talent in the world of competitive racing.
                        With a focus on precision, speed, and technical mastery, he is carving his path
                        to the top of the podium.
                    </p>
                    <a href="/about" className="link-arrow">Read Full Biography &rarr;</a>
                </div>
                <div className="about-image glass">
                    {/* Placeholder for driver image */}
                    <div className="placeholder-driver">DRIVER IMAGE</div>
                </div>
            </section>
        </div>
    );
};

const StatCard = ({ icon, number, label }: { icon: any, number: string, label: string }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="stat-card glass"
    >
        <div className="stat-icon">{icon}</div>
        <div className="stat-number">{number}</div>
        <div className="stat-label">{label}</div>
    </motion.div>
);

export default Home;
