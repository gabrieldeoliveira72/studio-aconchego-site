import React from 'react';
import { motion } from 'framer-motion';
import { FaWifi, FaSnowflake, FaUtensils, FaCar, FaTv, FaShower } from 'react-icons/fa';

const amenities = [
    { icon: <FaWifi />, title: "Wi-Fi Gratuito", desc: "Conexão de alta velocidade" },
    { icon: <FaSnowflake />, title: "Ar Condicionado", desc: "Ambiente climatizado" },
    { icon: <FaUtensils />, title: "Cozinha Compacta", desc: "Micro-ondas e frigobar" },
    { icon: <FaCar />, title: "Estacionamento", desc: "Vaga privativa gratuita" },
    { icon: <FaTv />, title: "Smart TV", desc: "Entretenimento garantido" },
    { icon: <FaShower />, title: "Banheiro Privativo", desc: "Comodidade e privacidade" },
];

const Amenities = () => {
    return (
        <section style={{ padding: '8rem 2rem', backgroundColor: '#fff' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        textAlign: 'center',
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        marginBottom: '4rem',
                        color: 'var(--color-primary)'
                    }}
                >
                    Comodidades
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {amenities.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            style={{
                                padding: '2rem',
                                backgroundColor: 'var(--color-bg)',
                                borderRadius: '20px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                textAlign: 'center',
                                cursor: 'default',
                                transition: 'box-shadow 0.3s ease'
                            }}
                        >
                            <div style={{ fontSize: '2.5rem', color: 'var(--color-secondary)', marginBottom: '1rem' }}>
                                {item.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-text)' }}>{item.title}</h3>
                            <p style={{ color: '#666' }}>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Amenities;
