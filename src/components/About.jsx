import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '2rem', color: 'var(--color-primary)' }}>
                        Um espaço pensado para você
                    </h2>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem', color: 'var(--color-text)' }}>
                        Localizado no coração de Correntina, o Studio Aconchego oferece a combinação perfeita entre a praticidade urbana e a tranquilidade que você merece.
                    </p>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--color-text)' }}>
                        Cada detalhe foi cuidadosamente planejado para proporcionar uma experiência única de hospedagem, com design moderno e todas as comodidades necessárias para sua estadia.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{
                        height: '500px',
                        backgroundColor: '#ddd',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        position: 'relative'
                    }}
                >
                    <img
                        src="/images/uploaded_image_0_1763666866302.jpg"
                        alt="Interior do Studio Aconchego"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default About;
