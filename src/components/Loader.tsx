import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import './Loader.css';

const Loader = ({ onFinish }: { onFinish: () => void }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onFinish, 100);
                    return 100;
                }
                return prev + (Math.random() * 10 + 5);
            });
        }, 20);
        return () => clearInterval(timer);
    }, [onFinish]);

    return (
        <div className="loader-container">
            <div className="speedometer">
                <svg viewBox="0 0 200 100" className="gauge">
                    <path d="M 20 100 A 80 80 0 0 1 180 100" className="gauge-bg" />
                    <motion.path
                        d="M 20 100 A 80 80 0 0 1 180 100"
                        className="gauge-fill"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: progress / 100 }}
                        transition={{ type: 'spring', stiffness: 60 }}
                    />
                </svg>
                <div className="speed-text">
                    <span className="speed-number">{Math.round(progress * 1.55)}</span>
                    <span className="speed-unit">km/h</span>
                </div>
            </div>
            <div className="loader-text">INITIALIZING SYSTEMS...</div>
        </div>
    );
};

export default Loader;
