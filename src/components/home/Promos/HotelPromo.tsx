'use client';

import React from 'react';

export default function HotelPromo() {
    return (
        <div style={{ backgroundColor: 'white', padding: '64px 0' }}>
            <div style={{ maxWidth: '1248px', margin: '0 auto', padding: '0 16px' }}>
                <div style={{
                    position: 'relative',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    height: '350px',
                    backgroundImage: "url('/images/hotels/hotel-hero.png')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to right, rgba(0,0,0,0.5), transparent)'
                    }} />
                    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 48px', color: 'white', maxWidth: '500px' }}>
                        <h2 style={{ fontSize: '40px', fontWeight: 'bold', marginBottom: '16px', lineHeight: '1.1' }}>Compare 2M+ properties</h2>
                        <p style={{ fontSize: '18px', marginBottom: '24px', opacity: 0.9 }}>From luxury resorts to budget stays — compare hotel deals from hundreds of booking sites worldwide.</p>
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
                            Find your room
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
