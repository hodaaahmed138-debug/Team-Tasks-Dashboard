function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <article className="card p-3.5">
      <p className="text-xs text-muted">{label}</p>
      <strong className="text-2xl">{value}</strong>
    </article>
  );
}

export default StatCard;
