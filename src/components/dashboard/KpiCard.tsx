import "./Kpi.css";

interface KpiCardProps {
  title: string;
  value: number;
}

function KpiCard({ title, value }: KpiCardProps) {
  return (
    <article className="kpi-card">
      <h2 className="kpi-card-title">{title}</h2>

      <p className="kpi-card-value">{value}</p>
    </article>
  );
}

export default KpiCard;
