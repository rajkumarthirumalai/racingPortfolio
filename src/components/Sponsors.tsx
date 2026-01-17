import { motion } from 'framer-motion';
import './Sponsors.css';

const sponsors = [
    'RedBull', 'Pirelli', 'Mobil1', 'Brembo', 'Sparco',
    'TagHeuer', 'GoPro', 'MonsterEnergy'
];

const Sponsors = () => {
    return (
        <section className="sponsors-section">
            <div className="container">
                <h3 className="section-subtitle center">Official Partners</h3>
                <div className="marquee">
                    <motion.div
                        className="track"
                        animate={{ x: [0, -1000] }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    >
                        {[...sponsors, ...sponsors, ...sponsors].map((sponsor, index) => (
                            <div key={index} className="sponsor-logo">
                                {sponsor}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Sponsors;
