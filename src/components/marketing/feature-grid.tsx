import { Card } from "@/components/ui";

export type Feature = {
  title: string;
  text: string;
  tag?: string;
};

export function FeatureGrid({
  features,
  columns = 3,
}: {
  features: Feature[];
  columns?: 2 | 3 | 4;
}) {
  const cols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  }[columns];
  return (
    <div className={`grid gap-4 ${cols}`}>
      {features.map((f) => (
        <Card key={f.title}>
          {f.tag && (
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">
              {f.tag}
            </span>
          )}
          <h3 className="mt-1 font-display text-lg text-navy">{f.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{f.text}</p>
        </Card>
      ))}
    </div>
  );
}
