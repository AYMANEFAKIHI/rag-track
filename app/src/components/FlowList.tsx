export function FlowList({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol className={`flow flow-${steps.length} mt-6`} aria-label={label}>
      {steps.map((step, i) => (
        <li key={step} style={{ '--i': i } as React.CSSProperties}>
          {step}
        </li>
      ))}
    </ol>
  );
}
