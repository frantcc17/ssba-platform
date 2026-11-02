"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateProfile } from "@/app/(dashboard)/_actions/profile";
import { UniversitySelect } from "@/components/forms/university-select";

type ProfileData = {
  nickname: string;
  avatarUrl: string | null;
  university: string;
  bio: string;
  career: string;
  gradYear: number | null;
  city: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  skills: string;
  isAlumni: boolean;
  alumniHelp: string;
  directoryVisible: boolean;
};

/** Redimensiona/comprime la imagen en el cliente antes de enviarla (evita subir fotos de varios MB a la BD). */
function fileToAvatarDataUrl(file: File, size = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();
    reader.onload = () => {
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("canvas no soportado"));
        // Recorte centrado a cuadrado.
        const s = Math.min(img.width, img.height);
        const sx = (img.width - s) / 2;
        const sy = (img.height - s) / 2;
        ctx.drawImage(img, sx, sy, s, s, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function initials(name: string) {
  const source = name.trim() || "?";
  return source
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function ProfileForm({
  profile,
  email,
  consentOutdated = false,
}: {
  profile: ProfileData;
  email: string;
  /** Activó el directorio con el texto anterior (solo miembros): debe volver a aceptar. */
  consentOutdated?: boolean;
}) {
  const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl);
  const [nickname, setNickname] = useState(profile.nickname);
  const [university, setUniversity] = useState(profile.university);
  const [bio, setBio] = useState(profile.bio);
  const [career, setCareer] = useState(profile.career);
  const [gradYear, setGradYear] = useState(profile.gradYear?.toString() ?? "");
  const [city, setCity] = useState(profile.city);
  const [githubUrl, setGithubUrl] = useState(profile.githubUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedinUrl);
  const [portfolioUrl, setPortfolioUrl] = useState(profile.portfolioUrl);
  const [skills, setSkills] = useState(profile.skills);
  const [isAlumni, setIsAlumni] = useState(profile.isAlumni);
  const [alumniHelp, setAlumniHelp] = useState(profile.alumniHelp);
  const [directoryVisible, setDirectoryVisible] = useState(profile.directoryVisible);

  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, start] = useTransition();
  const fileInput = useRef<HTMLInputElement>(null);
  const router = useRouter();

  async function onPickAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToAvatarDataUrl(file);
      setAvatarUrl(dataUrl);
    } catch {
      setError("No se pudo procesar la imagen. Prueba con otra.");
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    start(async () => {
      const res = await updateProfile({
        nickname,
        avatarUrl,
        university,
        bio,
        career,
        gradYear,
        city,
        githubUrl,
        linkedinUrl,
        portfolioUrl,
        skills,
        isAlumni,
        alumniHelp,
        directoryVisible,
      });
      if ("error" in res && res.error) {
        setError(res.error);
        return;
      }
      setSaved(true);
      router.refresh();
    });
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-8">
      {/* Avatar */}
      <div className="flex items-center gap-5">
        <span className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 font-display text-xl text-slate-500">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- data: URL, tamaño ya controlado en el cliente
            <img src={avatarUrl} alt="Tu avatar" className="h-full w-full object-cover" />
          ) : (
            initials(nickname || email)
          )}
        </span>
        <div>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm text-navy transition hover:bg-slate-50"
          >
            Cambiar foto
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            onChange={onPickAvatar}
            className="hidden"
          />
          <p className="mt-1 text-xs text-slate-500">JPG o PNG. Se recorta a cuadrado.</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Nickname
          </label>
          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            required
            maxLength={24}
            pattern="[a-zA-Z0-9_.\-]{3,24}"
            placeholder="Ej. ana_chain"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <p className="mt-1 text-xs text-slate-500">Cómo te verán en SSBA. 3-24 caracteres.</p>
        </div>

        <div>
          <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Email
          </label>
          <input
            value={email}
            disabled
            className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500"
          />
        </div>

        <div>
          <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Universidad
          </label>
          <div className="mt-1">
            <UniversitySelect
              value={university}
              onChange={setUniversity}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Carrera
          </label>
          <input
            value={career}
            onChange={(e) => setCareer(e.target.value)}
            maxLength={80}
            placeholder="Ej. Doble grado en Derecho y ADE"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Año de graduación
          </label>
          <input
            value={gradYear}
            onChange={(e) => setGradYear(e.target.value)}
            type="number"
            min={1990}
            max={2100}
            placeholder="2027"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Ciudad
          </label>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            maxLength={60}
            placeholder="Madrid"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Temas / skills de interés
          </label>
          <input
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            maxLength={200}
            placeholder="DeFi, Solidity, regulación..."
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
          Sobre ti
        </label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          maxLength={400}
          rows={3}
          placeholder="Una breve presentación: qué estudias, qué te interesa de blockchain, qué buscas en SSBA."
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500">
          Enlaces (visibles para empresas en Talent Network)
        </h3>
        <div className="mt-2 grid gap-4 sm:grid-cols-3">
          <input
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="github.com/tu-usuario"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            placeholder="linkedin.com/in/tu-perfil"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            value={portfolioUrl}
            onChange={(e) => setPortfolioUrl(e.target.value)}
            placeholder="tu-portfolio.com"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 p-5">
        {consentOutdated && (
          <p className="mb-4 rounded-lg bg-amber/10 p-3 text-xs text-navy">
            Hemos actualizado esta opción: ahora tu perfil también se muestra en la página pública
            de Talento. Lee el nuevo texto y vuelve a activarla si quieres seguir apareciendo.
          </p>
        )}
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={directoryVisible}
            onChange={(e) => setDirectoryVisible(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300"
          />
          <span>
            <span className="block text-sm font-medium text-navy">
              Hacer público mi perfil: directorio de miembros y Talento → Estudiantes
            </span>
            <span className="block text-xs text-slate-500">
              Tu perfil aparecerá en el directorio de miembros y en la página pública{" "}
              <strong className="font-medium">Talento → Estudiantes</strong>, visible para
              cualquier persona en internet, incluidas las empresas. Se mostrarán tu nombre,
              nickname, foto, universidad, carrera, año de graduación, ciudad, intereses,
              biografía, enlaces y, si eres alumni, cómo puedes ayudar. Nunca tu email.
              Puedes desactivarlo cuando quieras y desaparecerá de ambos sitios.
              Para aparecer necesitas tener el email confirmado.
            </span>
          </span>
        </label>
      </div>

      <div className="rounded-xl border border-slate-200 p-5">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={isAlumni}
            onChange={(e) => setIsAlumni(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300"
          />
          <span>
            <span className="block text-sm font-medium text-navy">
              Ya no soy estudiante activo, pero quiero seguir conectado/a (Red de Alumni)
            </span>
            <span className="block text-xs text-slate-500">
              Aparecerás en el directorio de Alumni para que la comunidad actual sepa que puede contar contigo.
            </span>
          </span>
        </label>

        {isAlumni && (
          <div className="mt-4 pl-7">
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
              ¿Cómo quieres ayudar?
            </label>
            <input
              value={alumniHelp}
              onChange={(e) => setAlumniHelp(e.target.value)}
              maxLength={200}
              placeholder="Ej. Mentoría, dar una charla, revisar CVs, oportunidades en mi empresa..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {saved && !error && <p className="text-sm text-emerald-600">Perfil guardado.</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-blue px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Guardando…" : "Guardar cambios"}
      </button>
    </form>
  );
}
