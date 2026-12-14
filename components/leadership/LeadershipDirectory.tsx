import Link from "next/link";
import leaders from "@/lib/leaders";
import { departments } from "@/lib/departments";
import type { Leader } from "@/types/leader";
import PageHero from "@/components/layout/PageHero";
import MemberCard from "@/components/leadership/MemberCard";

function getTeamForDept(leaders: Leader[], deptId: string): Leader[] {
  if (deptId === "executive") {
    return leaders.filter((leader) => leader.department.toLowerCase().includes("executive"));
  }
  const dept = departments.find((d) => d.id === deptId);
  if (!dept) return [];
  const deptNameNormalized = dept.name.toLowerCase().replace(/\s+/g, "");
  return leaders.filter((leader) => {
    const leaderDeptNormalized = leader.department.toLowerCase().replace(/\s+/g, "");
    return (
      leaderDeptNormalized.includes(deptNameNormalized) || deptNameNormalized.includes(leaderDeptNormalized)
    );
  });
}

export default function LeadershipDirectory({ activeRole }: { activeRole: string }) {
  const currentTeam = getTeamForDept(leaders, activeRole);
  const activeDept = departments.find((d) => d.id === activeRole)!;

  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="Our Leadership"
        description="Meet the dedicated team of leaders who guide the Black Youth Empowerment Network's mission and vision — organized by the departments that keep BYEN moving."
        accent="ocean"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Department tabs: one scrollable row on phones, wrapping centered row from tablet up */}
        <nav aria-label="Departments" className="mb-14">
          <div className="flex sm:flex-wrap sm:justify-center gap-2 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            {departments.map((dept) => {
              const isActive = activeRole === dept.id;
              return (
                <Link
                  key={dept.id}
                  href={`/leadership/department/${dept.id}`}
                  scroll={false}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex-shrink-0 inline-flex items-center gap-2 notch-sm px-3.5 py-2 text-[11px] font-bold uppercase tracking-wide whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "bg-brand-brown text-white shadow-md"
                      : "bg-white text-brand-brown/60 border border-brand-brown/10 hover:border-brand-brown/30 hover:text-brand-brown"
                  }`}
                >
                  <span className={isActive ? "text-brand-lime" : "text-brand-chili"}>{dept.icon}</span>
                  {dept.name}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="text-center mb-14">
          <h2 className="text-xl sm:text-2xl font-bold uppercase text-brand-brown mb-6 border-b-2 border-brand-chili inline-block pb-2">
            {activeDept.name}
          </h2>
          <p className="text-sm text-brand-brown/70 max-w-2xl mx-auto leading-relaxed">{activeDept.description}</p>
        </div>

        {currentTeam.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-14">
            {currentTeam.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        ) : (
          <div className="notch-lg bg-brand-cream text-center py-16">
            <p className="text-sm text-brand-brown/60">Leadership information coming soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
