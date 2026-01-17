import { motion } from 'framer-motion';
import './GalleryPreview.css';

const images = [
    'https://images.unsplash.com/photo-1547754980-3df97fed72a8?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517524008697-54378319208e?auto=format&fit=crop&q=80',
];

const GalleryPreview = () => {
    return (
        <section className="gallery-preview">
            <div className="container">
                <h2 className="section-title text-right">Momentum</h2>
            </div>
            <div className="gallery-strip">
                {images.map((img, index) => (
                    <motion.div
                        key={index}
                        className="gallery-item"
                        whileHover={{ scale: 1.05 }}
                    >
                        <img src={img} alt={`Race ${index + 1}`} />
                        <div className="gallery-overlay">
                            <span>View Full Gallery</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default GalleryPreview;
