'use client';

import React from 'react';

export default function SingaporePromo() {
    return (
        <div style={{ backgroundColor: '#05203c', padding: '32px 0 64px' }}>
            <div style={{ maxWidth: '1248px', margin: '0 auto', padding: '0 16px' }}>
                <div style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    height: '550px',
                    backgroundImage: "url('/images/destinations/singapore_promo.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to right, rgba(0,0,0,0.6), transparent)'
                    }} />
                    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 48px', color: 'white', maxWidth: '500px' }}>
                        <div style={{ fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '16px', textTransform: 'uppercase' }}>Launching from New Zealand</div>
                        <h2 style={{ fontSize: '40px', fontWeight: 'bold', marginBottom: '16px', lineHeight: '1.1' }}>Explore the Pacific & Beyond</h2>
                        <p style={{ fontSize: '16px', marginBottom: '24px', opacity: 0.85, lineHeight: '1.5' }}>
                            From Auckland to Fiji, Bali to Bangkok — compare flights, hotels & tours
                            across the Pacific region. One search is all you need.
                        </p>
                        <button style={{
                            backgroundColor: 'white',
                            color: '#05203c',
                            padding: '12px 24px',
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            border: 'none',
                            width: 'fit-content',
                            cursor: 'pointer'
                        }}>
                            Discover destinations
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
