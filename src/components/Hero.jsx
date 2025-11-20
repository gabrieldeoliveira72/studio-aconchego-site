import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section style={{
            position: 'relative',
            height: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none', // Allow clicks to pass through to 3D scene if needed, but usually we want UI interactive
            zIndex: 1
        }}>
            <div style={{ pointerEvents: 'auto', textAlign: 'center', padding: '2rem' }}>
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    style={{
                        fontSize: 'clamp(3rem, 8vw, 6rem)',
                        color: 'var(--color-text)',
                        marginBottom: '1rem',
                        letterSpacing: '-0.02em'
                    }}
                >
                    Studio Aconchego
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                    style={{
                        fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                        color: 'var(--color-secondary)',
                        marginBottom: '2rem',
                        maxWidth: '600px',
                        marginLeft: 'auto',
                        marginRight: 'auto'
                    }}
                >
                    O seu refúgio de tranquilidade e conforto em Correntina.
                </motion.p>

                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    style={{
                        padding: '1rem 2.5rem',
                        fontSize: '1.1rem',
                        backgroundColor: 'var(--color-primary)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 500,
                        boxShadow: '0 10px 20px rgba(199, 134, 101, 0.3)'
                    }}
                >
                    Reservar Agora
                </motion.button>
            </div>
        </section>
    );
};

export default Hero;
