'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Simple authentication check (in production, this should be server-side)
    // For now, using demo credentials
    if (email === 'admin@bhuraro.com' && password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      setError('Invalid email or password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  if (!isAuthenticated) {
    return (
      <div className={styles.loginContainer}>
        <div className={styles.loginCard}>
          <div className={styles.loginHeader}>
            <h1 className={styles.loginTitle}>BHURARO Admin</h1>
            <p className={styles.loginSubtitle}>Sign in to access the dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className={styles.loginForm}>
            {error && (
              <div className={styles.errorMessage}>{error}</div>
            )}
            
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                placeholder="admin@bhuraro.com"
                required
              />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                placeholder="••••••••"
                required
              />
            </div>
            
            <button type="submit" className={styles.submitBtn}>
              Sign In
            </button>
            
            <p className={styles.demoNote}>
              Demo credentials: admin@bhuraro.com / admin123
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboardContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>BHURARO</h2>
          <p className={styles.sidebarSubtitle}>Admin Dashboard</p>
        </div>
        
        <nav className={styles.nav}>
          <a href="#" className={`${styles.navItem} ${styles.navItemActive}`}>
            <span className={styles.navIcon}>📊</span>
            Dashboard
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>✈️</span>
            Flights
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>🏨</span>
            Hotels
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>🚗</span>
            Cars
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>📦</span>
            Packages
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>👥</span>
            Users
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>💰</span>
            Revenue
          </a>
          <a href="#" className={styles.navItem}>
            <span className={styles.navIcon}>⚙️</span>
            Settings
          </a>
        </nav>
        
        <div className={styles.sidebarFooter}>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Sign Out
          </button>
        </div>
      </aside>
      
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <h1 className={styles.pageTitle}>Dashboard Overview</h1>
          <div className={styles.headerActions}>
            <button className={styles.headerBtn}>Refresh</button>
            <button className={styles.headerBtn}>Export</button>
          </div>
        </header>
        
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>✈️</div>
            <div className={styles.statContent}>
              <h3 className={styles.statValue}>12,453</h3>
              <p className={styles.statLabel}>Total Bookings</p>
              <span className={styles.statChange}>+12.5%</span>
            </div>
          </div>
          
          <div className={styles.statCard}>
            <div className={styles.statIcon}>💰</div>
            <div className={styles.statContent}>
              <h3 className={styles.statValue}>$245,890</h3>
              <p className={styles.statLabel}>Revenue</p>
              <span className={styles.statChange}>+8.2%</span>
            </div>
          </div>
          
          <div className={styles.statCard}>
            <div className={styles.statIcon}>👥</div>
            <div className={styles.statContent}>
              <h3 className={styles.statValue}>8,234</h3>
              <p className={styles.statLabel}>Active Users</p>
              <span className={styles.statChange}>+15.3%</span>
            </div>
          </div>
          
          <div className={styles.statCard}>
            <div className={styles.statIcon}>⭐</div>
            <div className={styles.statContent}>
              <h3 className={styles.statValue}>4.8</h3>
              <p className={styles.statLabel}>Avg. Rating</p>
              <span className={styles.statChange}>+0.3</span>
            </div>
          </div>
        </div>
        
        <div className={styles.chartsRow}>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Bookings Overview</h3>
            <div className={styles.chartPlaceholder}>
              📈 Chart: Bookings trend over the last 30 days
            </div>
          </div>
          
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Revenue by Service</h3>
            <div className={styles.chartPlaceholder}>
              🥧 Chart: Revenue distribution (Flights, Hotels, Cars, etc.)
            </div>
          </div>
        </div>
        
        <div className={styles.tableCard}>
          <h3 className={styles.tableTitle}>Recent Bookings</h3>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#BK12453</td>
                  <td>John Smith</td>
                  <td>Flight</td>
                  <td>$599</td>
                  <td><span className={styles.statusConfirmed}>Confirmed</span></td>
                  <td>2024-01-15</td>
                </tr>
                <tr>
                  <td>#BK12452</td>
                  <td>Sarah Johnson</td>
                  <td>Hotel</td>
                  <td>$399</td>
                  <td><span className={styles.statusPending}>Pending</span></td>
                  <td>2024-01-15</td>
                </tr>
                <tr>
                  <td>#BK12451</td>
                  <td>Mike Williams</td>
                  <td>Car</td>
                  <td>$199</td>
                  <td><span className={styles.statusConfirmed}>Confirmed</span></td>
                  <td>2024-01-14</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
