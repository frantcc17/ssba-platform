import { auth } from "@/auth";
import { PassportCard } from "@/components/passport/passport-card";
import { getProgress } from "@/lib/progress";
import { levels, pointActions } from "@/lib/passport";

export default async function Page() {
  const session = await auth();
  const { passport } = await getProgress(session?.user?.email);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <h1 className="font-display text-2xl font-semibold text-navy">Tu Passport</h1>
      <PassportCard passport={passport} />

      <section>
        <h2 className="mb-4 font-display text-lg font-semibold text-navy">Niveles</h2>
        <div className="space-y-2">
          {levels.map((l) => {
            const current = l.name === passport.level;
            return (
              <div
                key={l.name}
                className={`flex items-center justify-between rounded-xl border p-4 ${
                  current ? "border-blue bg-blue/5" : "border-slate-200"
                }`}
              >
                <span
                  className={`font-display ${current ? "text-blue" : "text-navy"}`}
                >
                  {l.name}
                </span>
                <span className="font-mono text-xs text-slate-500">{l.min} pts</span>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 font-display text-lg font-semibold text-navy">
          Cómo ganar puntos
        </h2>
        <div className="space-y-2">
          {pointActions.map((a) => (
            <div
              key={a.action}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4"
            >
              <span className="text-sm text-navy">{a.action}</span>
              <span className="font-mono text-sm text-cyan-600">{a.points}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
