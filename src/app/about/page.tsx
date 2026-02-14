import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import styles from './page.module.css';
import Link from 'next/link';

export const metadata = {
    title: 'About Bhuraro – Our Story | Explore. Experience. Enjoy.',
    description: 'Learn about Bhuraro\'s mission to simplify travel planning. From dreams to destinations — travel with trust, travel with Bhuraro.',
};

export default function AboutPage() {
    return (
        <>
            <div style={{ backgroundColor: 'var(--color-bg-dark)' }}>
                <Header />
            </div>

            {/* Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.heroContent}>
                    <p className={styles.heroTagline}>Our Story</p>
                    <h1 className={styles.heroTitle}>Explore. Experience. Enjoy.</h1>
                    <p className={styles.heroSubtitle}>
                        From dreams to destinations — travel with trust, travel with Bhuraro.
                    </p>
                </div>
            </section>

            {/* Stats Bar */}
            <section className={styles.statsBar}>
                <div className={styles.statsContainer}>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>500+</span>
                        <span className={styles.statLabel}>Airlines Compared</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>2M+</span>
                        <span className={styles.statLabel}>Hotels Worldwide</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>190+</span>
                        <span className={styles.statLabel}>Countries Covered</span>
                    </div>
                    <div className={styles.statItem}>
                        <span className={styles.statNumber}>12</span>
                        <span className={styles.statLabel}>Years of Hospitality</span>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className={styles.storySection}>
                <div className={styles.storyContainer}>
                    <div className={styles.storyHeader}>
                        <p className={styles.sectionTag}>About Us</p>
                        <h2 className={styles.sectionTitle}>How It All Started</h2>
                    </div>
                    <div className={styles.storyContent}>
                        <p className={styles.storyParagraph}>
                            Our founder learned early that the <strong>magic of life lies in the journey</strong>, not just the destination. After 12 years in hospitality, we saw how complicated travel planning can be — and we knew it could be easier, more joyful, and accessible for everyone.
                        </p>
                        <div className={styles.storyHighlight}>
                            &ldquo;Travel allows us to see the world, celebrate life, embrace humanity, and build trust.&rdquo;
                        </div>
                        <p className={styles.storyParagraph}>
                            That&apos;s why <strong>Bhuraro</strong> created a platform that brings everything together in one place — flights, hotels, activities, and experiences — making it simple for families, dreamers, and adventurers to explore the world.
                        </p>
                        <p className={styles.storyParagraph}>
                            Our mission is to help everyone <strong>see more, do more, and live more</strong>, because the best stories begin when you step out the door.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className={styles.valuesSection}>
                <div className={styles.valuesContainer}>
                    <div className={styles.valuesHeader}>
                        <p className={styles.sectionTag}>What We Believe</p>
                        <h2 className={styles.sectionTitle}>Our Values</h2>
                    </div>
                    <div className={styles.valuesGrid}>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon} style={{ background: 'linear-gradient(135deg, #e6f4ff, #bde0fe)' }}>🌍</div>
                            <h3 className={styles.valueTitle}>Explore</h3>
                            <p className={styles.valueDescription}>We believe the world is meant to be seen. From hidden gems to iconic landmarks — every journey starts with curiosity.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon} style={{ background: 'linear-gradient(135deg, #fff3e0, #ffe0b2)' }}>✨</div>
                            <h3 className={styles.valueTitle}>Experience</h3>
                            <p className={styles.valueDescription}>Travel is about moments, not just places. We connect you with authentic experiences that create lasting memories.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon} style={{ background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)' }}>😊</div>
                            <h3 className={styles.valueTitle}>Enjoy</h3>
                            <p className={styles.valueDescription}>Planning should be joyful, not stressful. One search, everything you need — that&apos;s the Bhuraro promise.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon} style={{ background: 'linear-gradient(135deg, #f3e5f5, #e1bee7)' }}>🤝</div>
                            <h3 className={styles.valueTitle}>Trust</h3>
                            <p className={styles.valueDescription}>Transparent pricing, honest comparisons, and real reviews. We earn your trust with every search.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon} style={{ background: 'linear-gradient(135deg, #fce4ec, #f8bbd0)' }}>❤️</div>
                            <h3 className={styles.valueTitle}>Accessibility</h3>
                            <p className={styles.valueDescription}>Everyone deserves to travel. We make it possible with deals for every budget and trip type.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <div className={styles.valueIcon} style={{ background: 'linear-gradient(135deg, #e0f7fa, #b2ebf2)' }}>🚀</div>
                            <h3 className={styles.valueTitle}>Innovation</h3>
                            <p className={styles.valueDescription}>AI-powered search, smart filtering, and predictive pricing — we&apos;re building the future of travel planning.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission CTA */}
            <section className={styles.missionSection}>
                <div className={styles.missionContainer}>
                    <p className={styles.missionQuote}>
                        From dreams to destinations — travel with trust, travel with Bhuraro.
                    </p>
                    <p className={styles.missionSub}>
                        One search. All travel. Compare 500+ airlines, 2M+ hotels, car rentals, tours, and travel insurance — all in one place.
                    </p>
                    <Link href="/" className={styles.missionCta}>
                        Start Exploring →
                    </Link>
                </div>
            </section>

            <Footer />
        </>
    );
}
