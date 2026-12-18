import { Users, Building2, Wallet } from 'lucide-react';

export default function StatsCards({ stats }) {
  const cards = [
    { label: 'Total employees', value: stats?.total_employees ?? '—', Icon: Users, tone: 'blue' },
    { label: 'Departments', value: stats?.total_departments ?? '—', Icon: Building2, tone: 'purple' },
    {
      label: 'Average salary',
      value: stats ? `${Number(stats.average_salary).toLocaleString('fr-FR')} MAD` : '—',
      Icon: Wallet,
      tone: 'green',
    },
  ];

  return (
    <section className="stats-grid">
      {cards.map(({ label, value, Icon, tone }) => (
        <article className="stat-card" key={label}>
          <div className={`stat-icon ${tone}`}><Icon size={21} /></div>
          <div><p>{label}</p><strong>{value}</strong></div>
        </article>
      ))}
    </section>
  );
}
