import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import type { Leader } from "@/types/leader";

/** Round-headshot profile card shared by the Board of Directors and Leadership pages. */
export default function MemberCard({ member }: { member: Leader }) {
  return (
    <div className="w-full sm:w-72 flex flex-col items-center text-center">
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-brand-cream shadow-md">
        <Image
          src={member.cardImage ?? member.image}
          alt={member.name}
          fill
          sizes="208px"
          className="object-cover object-top"
        />
      </div>
      <h3 className="text-base sm:text-lg font-bold uppercase text-brand-brown mt-6">{member.name}</h3>
      <p className="text-sm text-brand-chili font-semibold mt-1 mb-4">{member.title}</p>
      <Link
        href={`/leadership/${member.id}`}
        className="notch-sm inline-flex items-center gap-2 bg-brand-chili hover:bg-brand-brown text-white text-xs font-semibold uppercase tracking-wide py-2.5 px-5 transition-colors"
      >
        View Profile
        <FiArrowRight />
      </Link>
    </div>
  );
}
