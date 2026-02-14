import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import styles from './page.module.css';
import Image from 'next/image';

export const metadata = {
    title: 'About Bhuraro – See Mother Earth',
    description: 'Our mission is to help everyone see more, do more, and live more because travel allows us to see the world.',
};

export default function AboutPage() {
    return (
        <>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
                {/* Make header transparent for this page if possible, or keep as is */}
                <Header />
            </div>

            {/* Hero Section */}
            <section className={styles.heroSection} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop')" }}>
                {/* Using a high-quality Unsplash placeholder for now since generation failed */}
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>
                        See Mother Earth
                        <span className={styles.globeIcon}>🌍</span>
                    </h1>

                    <div className={styles.heroButtons}>
                        <button className={styles.btnPrimary}>Plan Your Trip</button>
                        <button className={styles.btnSecondary}>Learn More</button>
                    </div>
                </div>
            </section>

            {/* Story Content */}
            <section className={styles.contentSection}>
                <div className={styles.contentContainer}>
                    <p className={styles.paragraph}>
                        Our founder learned early that the <strong className={styles.highlight}>magic of life lies in the journey</strong>, not just the destination. After 12 years in hospitality, we saw how complicated travel planning can be — and we knew it could be easier, more joyful, and accessible for everyone.
                    </p>

                    <div className={styles.divider}></div>

                    <p className={styles.paragraph}>
                        That’s why <strong className={styles.highlight}>Bhuraro brings everything together in one place</strong> — <br />
                        flights, hotels, activities, and experiences — making travel simple <br />
                        for families, dreamers, and adventurers.
                    </p>

                    <div className={styles.divider}></div>

                    <p className={styles.paragraph}>
                        Our mission is to help everyone <strong className={styles.highlight}>see more, do more, and live more</strong> <br />
                        because travel allows us to see the world, celebrate life, embrace humanity, and <strong className={styles.highlight}>build trust</strong>.
                    </p>
                </div>
            </section>

            {/* Map / Footer Tagline */}
            <section className={styles.mapSection}>
                <h2 className={styles.mapTitle}>From dreams to destinations — travel with trust, travel with Bhuraro.</h2>

                {/* Placeholder for the world map graphic */}
                <div className={styles.mapImageContainer}>
                    <Image
                        src="/images/placeholders/world_map_blueprint.png" /* This would trigger a 404 but serves as placeholder in code structure */
                        alt="Bhuraro World Map"
                        width={800}
                        height={400}
                        style={{ width: '100%', height: 'auto', opacity: 0.6 }}
                        unoptimized
                    />
                    {/* Fallback visual if image missing */}
                    <div style={{
                        height: '300px',
                        background: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg") no-repeat center center',
                        backgroundSize: 'contain',
                        opacity: 0.1
                    }}></div>
                </div>
            </section>

            <Footer />
        </>
    );
}
