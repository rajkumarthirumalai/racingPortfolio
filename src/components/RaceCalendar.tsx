import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import './RaceCalendar.css';

const races = [
    { id: 1, name: 'Grand Prix of Bahrain', date: 'March 02, 2024', location: 'Sakhir', status: 'Upcoming' },
    { id: 2, name: 'Saudi Arabian GP', date: 'March 09, 2024', location: 'Jeddah', status: 'Upcoming' },
    { id: 3, name: 'Australian GP', date: 'March 24, 2024', location: 'Melbourne', status: 'Upcoming' },
];

const RaceCalendar = () => {
    return (
        <section className="calendar-section container">
            <h2 className="section-title">Race <span className="text-primary">Calendar</span></h2>
            <div className="calendar-grid">
                {races.map((race, i) => (
                    <motion.div
                        key={race.id}
                        className="race-card glass"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <div className="race-status">{race.status}</div>
                        <h3>{race.name}</h3>
                        <div className="race-meta">
                            <span><FaCalendarAlt /> {race.date}</span>
                            <span><FaMapMarkerAlt /> {race.location}</span>
                        </div>
                        <button className="btn-details">Race Details</button>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default RaceCalendar;
