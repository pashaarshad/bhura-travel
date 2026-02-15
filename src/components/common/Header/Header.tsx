'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.topRow}>
                    {/* Logo */}
                    <Link href="/" className={styles.logoLink}>
                        <Image
                            src="/images/logo_with_png.png"
                            alt="bhuraro.com Logo"
                            width={870}
                            height={200}
                            className={styles.logoImg}
                            priority
                        />
                    </Link>

                    {/* Right Actions */}
                    <div className={styles.actions}>
                        <Link href="/about" className={styles.actionBtn}>
                            About
                        </Link>
                        <Link href="/help" className={styles.actionBtn}>
                            Help
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
