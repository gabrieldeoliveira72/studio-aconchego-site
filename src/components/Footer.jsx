import React from 'react';
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#1a1a1a', color: '#fff', padding: '4rem 2rem' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem' }}>

                <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
                        Studio Aconchego
                    </h3>
                    <p style={{ color: '#999', lineHeight: '1.6' }}>
                        Sua melhor opção de hospedagem em Correntina. Conforto, segurança e praticidade.
                    </p>
                </div>

                <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Contato</h4>
                    <ul style={{ listStyle: 'none', color: '#999' }}>
                        <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaWhatsapp style={{ color: 'var(--color-secondary)' }} />
                            <span>(77) 99999-9999</span>
                        </li>
                        <li style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaInstagram style={{ color: 'var(--color-secondary)' }} />
                            <span>@studioaconchego</span>
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FaMapMarkerAlt style={{ color: 'var(--color-secondary)' }} />
                            <span>Correntina, Bahia</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Localização</h4>
                    <div style={{ width: '100%', height: '150px', backgroundColor: '#333', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
                        Mapa (Placeholder)
                    </div>
                </div>

            </div>

            <div style={{ borderTop: '1px solid #333', marginTop: '4rem', paddingTop: '2rem', textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
                &copy; {new Date().getFullYear()} Studio Aconchego Correntina. Todos os direitos reservados.
            </div>
        </footer>
    );
};

export default Footer;
