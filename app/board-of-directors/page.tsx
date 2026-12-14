import PageHero from "@/components/layout/PageHero";
import MemberCard from "@/components/leadership/MemberCard";
import leaders from "@/lib/leaders";

const boardMembers = leaders.filter((leader) => leader.status === "trustee" || leader.onBoard);

export default function BoardOfDirectors() {
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="Our Board of Directors"
        description="BYEN's Board of Directors provides governance and strategic guidance for the organization's national growth."
        accent="ocean"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-14">
          <h2 className="text-xl sm:text-2xl font-bold uppercase text-brand-brown mb-6 border-b-2 border-brand-chili inline-block pb-2">
            Board Members
          </h2>
          <p className="text-sm text-brand-brown/70 max-w-2xl mx-auto leading-relaxed">
            Our board members provide governance, strategic guidance, and long-term support for BYEN&apos;s
            national growth and sustainability.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-12 gap-y-14">
          {boardMembers.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
