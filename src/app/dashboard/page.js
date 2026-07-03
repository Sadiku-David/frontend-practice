// src/app/dashboard/page.js
import Sidebar from '@/features/dashboard/Sidebar';
import Header from '@/features/dashboard/Header';
import Card from '@/components/ui/Card';
import styles from './Dashboard.module.css';

export default function DashboardPage() {
    // Realistic mock data points reflecting the reference screenshots
    const userStats = [
        { label: 'New', value: '62%', color: '#f59e0b' },
        { label: 'Returning', value: '26%', color: '#3b82f6' },
        { label: 'Inactive', value: '12%', color: '#cbd5e1' }
    ];

    const subStats = [
        { label: 'Paid', value: '70%', color: '#3b82f6' },
        { label: 'Trial', value: '30%', color: '#60a5fa' }
    ];

    const customerOrders = [
        { profile: '👩‍💼', name: 'Press', city: 'London', date: '22.08.2022', status: 'Delivered', price: '$920', statusClass: styles.delivered },
        { profile: '👩', name: 'Marina', city: 'Man city', date: '24.08.2022', status: 'Processed', price: '$452', statusClass: styles.processed },
        { profile: '👨', name: 'Alex', city: 'Unknown', date: '18.08.2022', status: 'Cancelled', price: '$1200', statusClass: styles.cancelled },
        { profile: '🧔', name: 'Robert', city: 'New York', date: '03.08.2022', status: 'Delivered', price: '$1235', statusClass: styles.delivered }
    ];

    const chartMonths = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

    return (
        <div className={styles.wrapper}>
            <Sidebar />

            <main className={styles.mainContainer}>
                <Header />

                {/* Main 4-Column Summary Cards */}
                <div className={styles.grid}>
                    <Card title="Orders" value="201" change="8.2%" isPositive={true} icon="📋" />
                    <Card title="Approved" value="36" change="3.4%" isPositive={true} icon="✅" />
                    <Card title="Month total" value="25,410" change="0.2%" isPositive={false} icon="🪙" />
                    <Card title="Revenue" value="1,352" change="1.2%" isPositive={false} icon="💳" />
                </div>

                {/* Middle Visualization Row (Donuts & Analytics Grid) */}
                <div className={styles.midSection}>
                    <div className={styles.donutCard}>
                        <div className={styles.donutHeader}>
                            <h3>Users</h3>
                            <span className={styles.subHeading}>4.890</span>
                        </div>
                        <div className={styles.chartWrapper}>
                            <div className={styles.mockDonutCircle} style={{ background: 'conic-gradient(#f59e0b 0% 62%, #3b82f6 62% 88%, #e2e8f0 88% 100%)' }} />
                            <div className={styles.legendGrid}>
                                {userStats.map((item, index) => (
                                    <div key={index} className={styles.legendItem}>
                                        <span className={styles.dot} style={{ backgroundColor: item.color }} />
                                        <span className={styles.legendLabel}>{item.value} {item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className={styles.donutCard}>
                        <div className={styles.donutHeader}>
                            <h3>Subscriptions</h3>
                            <span className={styles.subHeading}>1.201</span>
                        </div>
                        <div className={styles.chartWrapper}>
                            <div className={styles.mockDonutCircle} style={{ background: 'conic-gradient(#3b82f6 0% 70%, #60a5fa 70% 100%)' }} />
                            <div className={styles.legendGrid}>
                                {subStats.map((item, index) => (
                                    <div key={index} className={styles.legendItem}>
                                        <span className={styles.dot} style={{ backgroundColor: item.color }} />
                                        <span className={styles.legendLabel}>{item.value} {item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Sales Dynamics Chart & Financial Status Grid */}
                <div className={styles.bottomSection}>
                    <div className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h3>Sales dynamics</h3>
                            <select className={styles.yearSelect} defaultValue="2021">
                                <option value="2021">2021</option>
                                <option value="2022">2022</option>
                            </select>
                        </div>
                        <div className={styles.barChartContainer}>
                            {chartMonths.map((month, idx) => {
                                // Alternating dummy heights to simulate realistic graphical look
                                const randomHeight = [65, 45, 80, 50, 95, 35, 75, 85, 40, 90, 80, 60][idx];
                                return (
                                    <div key={month} className={styles.barColumn}>
                                        <div className={styles.barTrack}>
                                            <div className={styles.barFill} style={{ height: `${randomHeight}%` }} />
                                        </div>
                                        <span className={styles.barLabel}>{month}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className={styles.sideSummaryColumn}>
                        <div className={styles.miniStatsCard}>
                            <div className={styles.miniIcon}>💼</div>
                            <div>
                                <p className={styles.miniTitle}>Paid Invoices</p>
                                <h4 className={styles.miniValue}>$30256.23</h4>
                                <span className={styles.badge}>+15%</span>
                            </div>
                        </div>

                        <div className={styles.miniStatsCard}>
                            <div className={styles.miniIcon}>💰</div>
                            <div>
                                <p className={styles.miniTitle}>Funds received</p>
                                <h4 className={styles.miniValue}>$150256.23</h4>
                                <span className={styles.badge} style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.1)' }}>+59%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Final Row: Customer Orders Table */}
                <div className={styles.tableCard}>
                    <div className={styles.tableHeader}>
                        <h3>Customer order</h3>
                        <button className={styles.refreshBtn}>🔄</button>
                    </div>
                    <table className={styles.ordersTable}>
                        <thead>
                            <tr>
                                <th>Profile</th>
                                <th>Address</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customerOrders.map((order, index) => (
                                <tr key={index}>
                                    <td className={styles.profileCell}>
                                        <span className={styles.profileAvatar}>{order.profile}</span>
                                        <span>{order.name}</span>
                                    </td>
                                    <td>{order.city}</td>
                                    <td>{order.date}</td>
                                    <td>
                                        <span className={`${styles.statusBadge} ${order.statusClass}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className={styles.priceColumn}>{order.price}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </main>
        </div>
    );
}