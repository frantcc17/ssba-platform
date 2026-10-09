import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { ProfileForm } from "@/components/dashboard/profile-form";

export const metadata: Metadata = { title: "Perfil · Panel" };

export default async function Page() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) redirect("/login");

  const user = await getUserByEmail(email);
  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-2xl font-semibold text-navy">Perfil</h1>
      <p className="mt-2 text-sm text-slate-600">
        Esto es lo que ve la asociación y, a través de Talent Network, las
        empresas: pon una foto, un nickname y los datos que te ayuden a
        destacar.
      </p>

      <ProfileForm
        email={user.email}
        profile={{
          nickname: user.nickname ?? "",
          avatarUrl: user.avatarUrl,
          university: user.university ?? "",
          bio: user.bio ?? "",
          career: user.career ?? "",
          gradYear: user.gradYear,
          city: user.city ?? "",
          githubUrl: user.githubUrl ?? "",
          linkedinUrl: user.linkedinUrl ?? "",
          portfolioUrl: user.portfolioUrl ?? "",
          skills: user.skills ?? "",
          isAlumni: user.isAlumni,
          alumniHelp: user.alumniHelp ?? "",
          // Solo cuenta como activado si se aceptó con el texto actual (público).
          directoryVisible: user.directoryVisible && !!user.profilePublicAt,
        }}
        consentOutdated={user.directoryVisible && !user.profilePublicAt}
      />
    </div>
  );
}
