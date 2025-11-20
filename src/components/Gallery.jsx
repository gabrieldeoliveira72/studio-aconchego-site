import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
    const [width, setWidth] = useState(0);
    const carousel = useRef();

    useEffect(() => {
        setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }, []);

    return (
        <section style={{ padding: '8rem 0', backgroundColor: 'var(--color-bg)', overflow: 'hidden' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto 4rem auto', padding: '0 2rem' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        color: 'var(--color-primary)',
                        marginBottom: '1rem'
                    }}
                >
                    Galeria
                </motion.h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--color-text)' }}>Conheça cada detalhe do nosso espaço.</p>
            </div>

            <motion.div
                ref={carousel}
                whileTap={{ cursor: "grabbing" }}
                style={{ cursor: "grab", overflow: "hidden" }}
            >
                <motion.div
                    drag="x"
                    dragConstraints={{ right: 0, left: -width }}
                    style={{ display: "flex", gap: "2rem", paddingLeft: "2rem", paddingRight: "2rem" }}
                >
                    {['/images/uploaded_image_0_1763666866302.jpg', '/images/uploaded_image_1_1763666866302.jpg', '/images/uploaded_image_2_1763666866302.jpg', '/images/uploaded_image_0_1763666866302.jpg', '/images/uploaded_image_1_1763666866302.jpg'].map((src, index) => (
                        <motion.div
                            key={index}
                            style={{
                                minWidth: "400px",
                                height: "500px",
                                borderRadius: "20px",
                                pointerEvents: "none",
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            <img
                                src={src}
                                alt={`Studio Aconchego ${index + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Gallery;
