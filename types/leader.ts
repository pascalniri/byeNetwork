export interface Leader {
  id: string;
  image: string;
  name: string;
  title: string;
  status: "director" | "trustee" | "supportTeam" | string;
  department: string;
  longBio: string;
  empowermentQuote: string;
  achievements: string[];
  education: string;
  /** Optional; shown in the profile's info panel when set. */
  location?: string;
  /** Optional professional/organization website; shown as a globe icon beside the socials. */
  website?: string;
  socialMedia: {
    ig: string;
    x: string;
    linkedIn: string;
    facebook: string;
    email: string;
  };
  gallery: string[];
}
