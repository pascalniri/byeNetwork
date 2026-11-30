"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { FiArrowRight, FiCalendar, FiUser, FiTag, FiX } from "react-icons/fi";
import PageHero from "@/components/layout/PageHero";

type Post = {
  /** Used as the URL hash (/news-and-blog#slug) so other pages can link straight to the story. */
  slug?: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured?: boolean;
  fullStory?: string;
  image?: string;
  imageAlt?: string;
  author?: string;
  authorRole?: string;
};

type Section = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  posts: Post[];
};

const byenVoicesSections: Section[] = [
  {
    id: "leadership-in-action",
    title: "BYEN Leadership in Action",
    description:
      "Highlights the work and initiatives led by BYEN's leadership team across various departments, providing insight into the behind-the-scenes efforts that drive the organization's impact.",
    icon: <FiCalendar className="w-5 h-5" />,
    posts: [
      {
        title: "Behind the Vision: An Exclusive Interview with BYEN's Leadership",
        excerpt:
          "Maya Evans sits down with National Executive Director Jay'Shun Mathews to discuss the driving vision for BYEN's upcoming program year, leadership philosophy, and the exciting announcement of James Brazzell as Co-Founder...",
        date: "August 2025",
        readTime: "12 min read",
        author: "Maya Evans",
        authorRole: "National Communications Manager",
        fullStory: `Ever wonder what it takes to build a nationwide network of over 200 young Black leaders? Well, this is your chance to find out. We're pulling back the curtain to give you an exclusive look into the minds behind the Black Youth Empowerment Network (BYEN), a collective dedicated to empowering a community that's too often made to feel invisible.

This inaugural article from BYEN Voices features our one-and-only National Executive Director & Co-Founder of BYEN, Jay'Shun Mathews. Get ready for a deep dive into the vision for the upcoming 2025-2026 program year. With so much anticipation surrounding the work we're doing, we're all more than eager to hear what our founders have in store.

On a personal note, what I'm most excited about is hearing Jay'Shun's thoughts on a recent and major development: our Deputy Executive Director, James Brazzell, is now also a Co-Founder. This change is an ode to how BYEN is ready to take our work to the next level.

This interview is more than just a conversation; it's a journey through the leadership philosophies, the trials and tribulations, and the incredible aspirations of our network. Our hope is that you finish this article feeling excited and inspired for everything we have planned in the year to come.

**Maya Evans (ME):** Welcome everyone, my name is Maya Evans, the National Editor-In-Chief of the official blog of BYEN, BYEN Voices, and BYEN's Communications Manager. I am so excited to be in discussion with Jay'Shun Mathews today. He is the National Executive Director and Co-Founder of BYEN, and we are sitting down to investigate his vision for the next program year.

**Jay'Shun Mathews (JM):** Thank you so much for having me, and as you said, I am the National Executive Director and Co-Founder of BYEN, and I'm really excited that we're launching BYEN Voices, and this BYEN Leadership-In-Action article is one of the first projects that we're gonna do under this initiative.

**ME:** Of course, and the excitement is shared! To get straight to the burning question, what is the driving vision for BYEN's upcoming program year, and what led you to this specific direction?

**JM:** For this year, the Black Youth Empowerment Network's vision is all about access, opportunity, and community. It really goes back to when I was a senior in high school and did not have access to things like scholarships, jobs, or internships. So I made it a point to create an organization that provides those things for free, because a lot of other programs out there cost money, and that's a huge barrier for Black youth. We want BYEN to be a bridge, connecting our members with opportunities that might not be widely broadcasted anymore, especially due to our political climate. Community, it is so essential right now. Seeing our people come together gives me so much joy, and I want BYEN to be a place that reinforces that sense of belonging.

**ME:** I can see how intentional you are with your vision, especially with not requiring people to pay for anything the network offers. Given our current sociopolitical and economic climate, we need as much support as possible within the Black community. These collectives are meant to give us the access, opportunity, and resources to use our voices in this world. I'm also curious about that intentionality: how does your philosophy for building your team apply to how you choose leaders for the network?

**JM:** I started to build a formula around intentionality. I call it the Three I's: intentionality, impact, and intimacy. I always use this whenever I'm launching a project or bringing someone onto the team. Intentionality is the key because when you have a reason behind something, you're able to pour your all into it. Then there's impact, because that's always greater than recognition. Not everybody gets an award, but that doesn't determine your success or the impact you're making. And finally, intimacy. We want our team and our members to truly be connected because a collective can always do more together than alone. I had to learn this as a leader: you go further and upwards with others, not by yourself.

**ME:** You're dropping gems. Your philosophy of the "Three I's" is brilliant, and I think it's something everyone could benefit from adopting. As a new member of the network, I've already experienced the impact of the collaborative culture of the collective – pushing me to lean on my peers to go forward together. With that in mind, how does the network plan to measure its impact this year?

**JM:** Previously, BYEN did not have a method to measure its success, but after relaunching in January 2025, we now track growth and engagement through our application process. Our goal is to grow from just over 200 members to more than 500 in the next cycle, with a target of at least 75% of those members being actively engaged. We also do so through personal stories and testimonies from our members. Hearing how the network has changed someone's life or perspective is the top priority. It is the driving force that keeps me going. Ultimately, the emotional impact and heartfelt connections are far more valuable than any numbers.

**ME:** Just knowing the story of how BYEN had to take a pause last year and everything that you've been through so far, the amount of perseverance that you have to carry yourself with must be immense. What does perseverance mean to you, and how do you instill it in the spirit of those you serve and work with?

**JM:** I see perseverance from both an organizational and a personal perspective. From an organizational standpoint, our current society is a test for BYEN. I'm inspired by those who came before us who faced even greater pressure, and I believe that if we can persevere through this test, we'll prove the network is a powerful and necessary voice for Black youth. Personally, this is a nonprofit, and as a college student, it's a huge time investment with no financial return. I instill this perseverance in my team by our collective lived experiences that the network blesses us with. By bringing them to meetings and events so they can see the powerful, human impact of our work firsthand. It's those cherished moments and emotional connections that keep us going, proving that the reward is far greater than any money we could ever earn.

**ME:** I can see how you're truly fulfilling your purpose. It's clear that you answered a calling that many people ignore, and you're using your gifts to help others. Your tunnel vision for giving back, regardless of the ups and downs, is incredibly inspiring. Another thing I had in mind was, how will you ensure that every program and initiative is intentionally designed to address the specific needs and challenges faced by Black youth today?

**JM:** BYEN ensures this by focusing on our four key initiatives. BYEN On the Ground: Civic Engagement Campaign is a program designed to get Black youth civically engaged for the upcoming midterms, following the example of our ancestors who used civic action to drive change. B.O.L.D. (Black Youth Onward In Leadership Development) Accelerator provides crucial leadership development and a small stipend for youth to create their own community initiatives, planting a seed for future social impact. The BYEN National Internship Program connects rural high school students with directors in the network, exposing them to the world of social entrepreneurship and providing mentorship and career readiness. Finally, BYEN Access provides resources, scholarship, and opportunities, directly addressing the original purpose of the network's creation by connecting members with the resources they need to succeed.

**JM:** To be transparent with you and our audience, two main challenges we face are creating original programs and securing funding. With so many existing organizations, we make our programs unique by focusing on our youth-led, grassroots approach. However, due to the current political climate, funding is being cut for organizations like ours, forcing us to be more strategic and often run programs on a smaller scale.

**ME:** Something that's very important to many people's leadership philosophies is being service-oriented. One can be a leader, but being a servant leader is a completely different ballpark, and it elevates one's integrity as a leader. So, how would you define servant-leadership in your own words? What does it look like within your vision for the year and how do you plan to carry yourself, with servant leadership in mind, throughout it?

**JM:** For me, servant leadership is about quality over quantity. It means prioritizing the emotional well-being of others and always being ready to aid, rather than focusing on surface level forms of success like numbers or money. I feel a higher calling to serve others, and I see this work as my duty. I see BYEN as my baby, and it's growing and gaining attention, so I rely on my team and my own integrity to remind me of the emotional investment that comes with my baby, and the great memories the team and I have made. This helps me stay focused on my purpose and remain a servant leader above all else.

**ME:** To add onto your statement, a servant cares for their people and is willing to sacrifice, whereas a leader often gives instruction based on their own singular perspective. A servant leader, however, embodies a plural mentality that is essential for leading a collective like yours forward with a genuine focus on the mission.

**ME:** Last but certainly not least, you'll be announcing that James Brazzell, the Deputy Executive Director, is being given the title of "Co-Founder". Can you speak to the significance of this moment and what James's contributions have meant to the rebuilding of the network?

**JM:** Wow. I had to pray about recognizing him officially as Co-Founder. I consulted a bunch of my friends and colleagues on it too. And truly, I believe that there's nobody more deserving that I ever met involving BYEN for the Co-Founder role than him. I always say how I created BYEN in 2024, which is true I did originally found BYEN. However, I did take a pause. When I got to Morehouse, I relaunched when I met James. In January, James gave me this whole new idea and vision for BYEN. That would have never existed if it wasn't for James.

**JM:** We met in November 2024, and it was a strange beginning. I was in his room talking to a friend about getting K-Pot before we left for Thanksgiving break, and James, in his outspoken fashion, insisted on coming with us. We had a great time, and then that turned into him and I staying up until 3:00 AM talking about the vision for BYEN. He wanted to join the team so badly, and after I told him to sleep on it, he texted me first thing the next morning saying, "I'm ready".

**JM:** From there, he joined as our Director of Partnerships and poured an immense amount of work into the relaunch. From reviewing applications to handling notifications, he helped me with everything. James Brazzell, he is a visionary. We've worked on the network for about ten months now, and he has treated it like it's his own baby. I witness his dedication since no matter where he goes he always inquires about improving the network and speaks greatly about the network too. When we went to a fellowship in New York, I'd always see him asking people how to make the network better. After he attends events from family reunions to parties, the BYEN instagram always gains a new follower.

**JM:** We weren't friends before BYEN, but we became friends through it. Friends running something together tends to have its challenges and debates, but our honest conversations have only challenged each other to be better. James is a Co-Founder because he's truly a founder of this current version of BYEN. He's my brother, and he's always by my side. Recently, he was joking about being a Co-Founder, and I just could not tell him I was planning to announce it. I'm so excited for him to officially get the recognition he deserves.

*This interview was conducted and written by Maya Evans, National Communications Manager and Editor-In-Chief of BYEN Voices.*`,
      },
    ],
  },
  {
    id: "member-spotlights",
    title: "Member Spotlights",
    description:
      "Regular interview-style features highlighting BYEN members (outside of the leadership team). These stories explore their personal journeys, motivations, goals, and how BYEN supports their growth and leadership.",
    icon: <FiUser className="w-5 h-5" />,
    posts: [
      {
        slug: "byen-uga-presidents",
        title: "BYEN UGA Presidents Reflect on Service, Legacy, and Greek Life",
        excerpt:
          "Founding president Kiersten Johnson and current president Zion Wright, both Fall 2026 initiates into historically Black Greek-letter organizations, reflect on service, belonging, and carrying a legacy forward...",
        date: "November 2026",
        readTime: "5 min read",
        featured: true,
        image: "/byen-uga-presidents.jpg",
        imageAlt: "Zion Wright and Kiersten Johnson at their Fall 2026 Greek-letter initiations",
        author: "BYEN Voices",
        authorRole: "Black Youth Empowerment Network, Inc.",
        fullStory: `Two leaders who have helped shape the Black Youth Empowerment Network's chapter at the University of Georgia are celebrating their initiation into historically Black Greek-letter organizations. Kiersten Johnson, BYEN UGA's founding president, was initiated into the Zeta Psi Chapter of Delta Sigma Theta Sorority, Inc., while current chapter president Zion Wright was initiated into the Zeta Iota Chapter of Kappa Alpha Psi Fraternity, Inc. Both are Fall 2026 initiates.

Johnson joined BYEN as an at-large member through its Spring 2025 cohort, while Wright joined as a chapter member through its Fall 2025 cohort. Their experiences have included national leadership opportunities, advocacy programming, and helping establish and lead BYEN's community at UGA.

BYEN Voices spoke with both about service, belonging, and the responsibility of contributing to a legacy. Their reflections offer a personal look at the values they carry into the communities they serve.

**Kiersten Johnson on Service as a Lifelong Commitment**

Johnson's introduction to BYEN grew out of her close friendship with founder Jay'Shun Mathews. She joined the network as an at-large member through its Spring 2025 cohort. That year, she participated in the Riley's Way Fellowship as a BYEN representative, traveling to Nashville, Tennessee, in February and New York City in June.

After spending time in New York City that summer, Johnson went on to charter BYEN's University of Georgia chapter that fall. She served as its founding president during the 2025–2026 academic year, helping establish a campus community that would continue under future chapter presidents.

For Johnson, founding BYEN UGA began with a willingness to respond to a need. That experience continues to inform her understanding of what it means to serve.

"Founding [BYEN UGA] taught me that service begins with recognizing a need and having the courage to do something about it," she said.

Her initiation into Delta Sigma Theta's Zeta Psi Chapter in Fall 2026 has deepened that commitment.

"Becoming a member of Delta Sigma Theta has deepened that understanding, reminding me that service is not simply an act, but a lifelong commitment to a purpose greater than oneself."

Asked what she hopes others experience through her leadership, Johnson emphasized belonging and the confidence to recognize their own potential.

"I hope people experience a sense of belonging, purpose, and empowerment through my leadership," she said.

That intention applies both to the communities she helps establish and those she enters as a new member.

"Whether I am building a community or joining one, I want my presence to inspire people to recognize their own potential."

Her definition of legacy centers on the difference a person makes in others' lives.

"To me, legacy is not measured by how many people remember your name, but by how many people are better because you were there."

**Zion Wright on Responsibility and Carrying a Legacy Forward**

Wright was welcomed into BYEN as a chapter member through its Fall 2025 cohort, joining as a chartering member of the University of Georgia chapter. He first served as editor-in-chief of BYEN's newsletter, The Black Wire.

He was later selected to join BYEN's delegation to the ACLU National Advocacy Institute in New York City in January 2026. His chapter subsequently elected him president for the 2026–2027 academic year, carrying forward the work Johnson helped begin.

For Wright, showing up for a community carries responsibilities that extend beyond a title or organizational affiliation.

"To me, showing up for your community means understanding that your presence should extend beyond the positions you hold or the organizations you represent," he said.

That responsibility includes paying attention to people whose needs and perspectives may receive less recognition.

"It means recognizing that you have a responsibility to the people around you, especially those who may not always have the resources, opportunities, or platforms to advocate for themselves."

Wright, a Fall 2026 initiate of Kappa Alpha Psi's Zeta Iota Chapter, described how his experiences in both organizations have informed that responsibility.

"Through BYEN, I have come to understand the importance of creating spaces where young Black leaders feel empowered to pursue excellence and become changemakers," Wright said.

"Similarly, joining Kappa Alpha Psi has reinforced the importance of service, achievement, and accountability to something greater than yourself."

Wright also emphasized the importance of using his opportunities to support those who follow him.

"I think showing up is ultimately about being intentional with what you have been given and making sure that the people coming behind you have opportunities to go even further."

Becoming part of Kappa Alpha Psi has prompted him to reflect on the work of previous generations and his own contribution to an enduring institution.

"I think joining Kappa Alpha Psi has given me a deeper appreciation for what it means to become part of a legacy that existed long before me," he said.

"There is a responsibility that comes with joining an organization with more than a century of history, knowing that you are now a part of something that generations of men have worked to build and uphold."

For Wright, honoring that history leaves room for individual purpose.

"It has taught me that carrying a legacy forward isn't necessarily about replicating what those before you have done, but understanding the foundation they laid and finding ways to contribute something of your own."

That perspective extends to his leadership at BYEN UGA and the communities he serves.

"I think the same applies to the communities I serve through BYEN and beyond," he said. "I want to honor the people and organizations that have helped shape me while also being intentional about the impact I leave behind."

*BYEN congratulates Kiersten Johnson and Zion Wright on their Fall 2026 initiations into the Zeta Psi Chapter of Delta Sigma Theta Sorority, Inc., and the Zeta Iota Chapter of Kappa Alpha Psi Fraternity, Inc., respectively, and recognizes their contributions as the founding and current presidents of its University of Georgia chapter.*`,
      },
    ],
  },
  {
    id: "impact-stories",
    title: "Impact Stories",
    description:
      "Showcases BYEN's work in communities through the efforts of members addressing important issues and uplifting those who are often overlooked or underserved.",
    icon: <FiArrowRight className="w-5 h-5" />,
    posts: [
      {
        title: "Impact Stories Coming Soon",
        excerpt: "Discover how BYEN members are making a difference...",
        date: "Coming Soon",
        readTime: "4 min read",
        featured: false,
      },
    ],
  },
  {
    id: "perspectives-deep-dives",
    title: "Perspectives x Deep Dives",
    description:
      "Opinion pieces, essays, and in-depth articles that examine challenges and opportunities facing Black youth. These writings emphasize the importance of equal opportunity, social justice, and community engagement.",
    icon: <FiTag className="w-5 h-5" />,
    posts: [
      {
        title: "Perspectives & Deep Dives Coming Soon",
        excerpt: "In-depth analysis and thought-provoking content...",
        date: "Coming Soon",
        readTime: "8 min read",
        featured: false,
      },
    ],
  },
];

const allPosts = byenVoicesSections.flatMap((section) =>
  section.posts.map((post) => ({ ...post, categoryId: section.id, categoryTitle: section.title }))
);

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

export default function NewsAndBlog() {
  const [selectedStory, setSelectedStory] = useState<(typeof allPosts)[number] | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");

  // Open the story named in the URL hash (e.g. /news-and-blog#byen-uga-presidents).
  useEffect(() => {
    const slug = window.location.hash.slice(1);
    const post = slug && allPosts.find((p) => p.slug === slug && p.fullStory);
    if (post) setSelectedStory(post);
  }, []);

  const openStory = (post: (typeof allPosts)[number]) => {
    if (!post.fullStory) return;
    setSelectedStory(post);
    if (post.slug) window.history.replaceState(null, "", `#${post.slug}`);
  };

  const closeStory = () => {
    setSelectedStory(null);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  const featuredPost = allPosts.find((p) => p.featured) || allPosts[0];
  const otherPosts = allPosts.filter((p) => p !== featuredPost);
  const displayedPosts =
    activeCategory === "all" ? otherPosts : otherPosts.filter((p) => p.categoryId === activeCategory);

  return (
    <div className="bg-brand-cream min-h-screen">
      <PageHero
        eyebrow="News & Blog"
        title="BYEN Voices"
        description="A youth-led storytelling platform celebrating changemakers, amplifying lived experiences, and shedding light on issues impacting Black youth."
        accent="green"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-16">
          <h2 className="text-xs font-bold tracking-widest text-brand-chili uppercase mb-4 border-b-2 border-brand-chili inline-block pb-1">
            Featured Story
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="notch-lg bg-brand-brown/10 p-0.5 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            onClick={() => openStory(featuredPost)}
          >
            <div className="notch-lg-inner bg-white overflow-hidden flex flex-col lg:flex-row">
              {featuredPost.image ? (
                <div className="lg:w-1/2 bg-brand-brown relative aspect-video">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.imageAlt ?? ""}
                    fill
                    priority
                    sizes="(min-width: 1024px) 576px, 100vw"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="lg:w-1/2 bg-brand-brown flex items-center justify-center p-12 lg:p-20 min-h-[280px] relative overflow-hidden">
                  <img
                    src="/branding/SVG/Pattern_Cream.svg"
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-10"
                  />
                  <div className="notch-md relative w-20 h-20 bg-brand-green flex items-center justify-center shadow-md">
                    <FiCalendar className="w-9 h-9 text-brand-brown" />
                  </div>
                </div>
              )}
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="notch-sm bg-brand-green/20 text-brand-brown px-3 py-1 text-xs font-bold uppercase tracking-wide">
                    {featuredPost.categoryTitle}
                  </span>
                  <span className="text-brand-brown/60 text-xs flex items-center">
                    <FiCalendar className="w-3.5 h-3.5 mr-1" />
                    {featuredPost.date}
                  </span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-brand-brown mb-4 leading-tight hover:text-brand-chili transition-colors">
                  {featuredPost.title}
                </h3>
                <p className="text-brand-brown/70 text-sm mb-6">{featuredPost.excerpt}</p>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="notch-sm w-10 h-10 bg-brand-cream flex items-center justify-center mr-3">
                      <FiUser className="w-5 h-5 text-brand-brown/60" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-brown">{featuredPost.author ?? "BYEN Team"}</p>
                      <p className="text-xs text-brand-brown/60">{featuredPost.readTime}</p>
                    </div>
                  </div>
                  <span className="text-brand-chili font-bold flex items-center group text-sm">
                    Read Story
                    <FiArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-10 border-b border-brand-brown/10 pb-6">
          <span className="text-brand-brown/60 font-semibold mr-2 hidden md:block text-sm">Filter by:</span>
          <button
            onClick={() => setActiveCategory("all")}
            className={`notch-sm px-5 py-2 text-xs font-bold uppercase tracking-wide transition-all ${
              activeCategory === "all"
                ? "bg-brand-brown text-white shadow-md"
                : "bg-white text-brand-brown/70 border border-brand-brown/20 hover:border-brand-brown"
            }`}
          >
            All News
          </button>
          {byenVoicesSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveCategory(section.id)}
              className={`notch-sm px-5 py-2 text-xs font-bold uppercase tracking-wide transition-all flex items-center gap-2 ${
                activeCategory === section.id
                  ? "bg-brand-brown text-white shadow-md"
                  : "bg-white text-brand-brown/70 border border-brand-brown/20 hover:border-brand-brown"
              }`}
            >
              {section.icon}
              <span className="hidden sm:inline">{section.title}</span>
            </button>
          ))}
        </div>

        <div>
          <h2 className="text-xl font-bold uppercase text-brand-brown mb-8">Latest Articles</h2>

          {displayedPosts.length > 0 ? (
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {displayedPosts.map((post, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  className={`notch-md bg-brand-brown/10 p-0.5 shadow-sm ${
                    post.fullStory ? "hover:shadow-lg cursor-pointer transition-shadow" : ""
                  }`}
                  onClick={() => openStory(post)}
                >
                  <div className="notch-md-inner bg-white overflow-hidden flex flex-col h-full">
                    {post.image ? (
                      <div className="h-40 relative bg-brand-brown border-b border-brand-brown/10">
                        <Image
                          src={post.image}
                          alt={post.imageAlt ?? ""}
                          fill
                          sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="h-40 bg-brand-cream flex items-center justify-center border-b border-brand-brown/10">
                        <div className="text-center text-brand-brown/30">
                          <FiUser className="w-10 h-10 mx-auto mb-2 opacity-60" />
                          <span className="text-xs font-medium">{post.fullStory ? post.categoryTitle : "Coming Soon"}</span>
                        </div>
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-grow">
                      <span className="text-xs font-bold text-brand-chili uppercase tracking-wider mb-3">
                        {post.categoryTitle}
                      </span>
                      <h3 className="text-base font-bold text-brand-brown mb-3 leading-snug hover:text-brand-chili transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-brand-brown/70 text-sm mb-6 line-clamp-3">{post.excerpt}</p>
                      <div className="mt-auto pt-4 border-t border-brand-brown/10 flex items-center justify-between text-xs text-brand-brown/60">
                        <span className="flex items-center">
                          <FiCalendar className="w-3.5 h-3.5 mr-1.5" />
                          {post.date}
                        </span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12">
              <p className="text-brand-brown/60 text-base">No articles found in this category.</p>
              <button onClick={() => setActiveCategory("all")} className="mt-4 text-brand-chili text-sm font-semibold hover:underline">
                View all articles
              </button>
            </div>
          )}
        </div>
      </div>

      {selectedStory && (
        <div className="fixed inset-0 bg-white z-[9999] overflow-y-auto">
          <div className="max-w-screen-md mx-auto relative min-h-screen flex flex-col pb-20">
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-brand-brown/10 p-4 flex justify-between items-center z-50">
              <div className="text-brand-chili font-bold uppercase tracking-widest text-xs">BYEN Voices</div>
              <button
                onClick={closeStory}
                className="notch-sm flex items-center gap-2 text-brand-brown/70 hover:text-brand-brown bg-brand-cream hover:bg-brand-cream/70 px-4 py-2 text-xs font-medium transition-colors"
              >
                <FiX className="w-4 h-4" />
                Close Article
              </button>
            </div>

            <div className="px-6 md:px-12 pt-16 pb-8 text-center">
              <span className="text-brand-chili font-bold tracking-widest uppercase text-xs mb-4 inline-block">
                {selectedStory.categoryTitle}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-brand-brown leading-tight mb-8">{selectedStory.title}</h1>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-brand-brown/60">
                <div className="flex items-center">
                  <div className="notch-sm w-12 h-12 bg-brand-cream flex items-center justify-center mr-3">
                    <FiUser className="w-6 h-6 text-brand-brown/60" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-brand-brown text-sm">
                      Written by {selectedStory.author ?? "BYEN Team"}
                    </p>
                    {selectedStory.authorRole && <p className="text-xs">{selectedStory.authorRole}</p>}
                  </div>
                </div>
                <div className="hidden md:block w-px h-8 bg-brand-brown/20"></div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="flex items-center">
                    <FiCalendar className="mr-2" />
                    {selectedStory.date}
                  </span>
                  <span>{selectedStory.readTime}</span>
                </div>
              </div>
            </div>

            {selectedStory.image && (
              <div className="px-6 md:px-12 mb-10">
                <div className="notch-md relative aspect-video overflow-hidden bg-brand-brown">
                  <Image
                    src={selectedStory.image}
                    alt={selectedStory.imageAlt ?? ""}
                    fill
                    sizes="(min-width: 768px) 672px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            <div className="px-6 md:px-12 max-w-none text-brand-brown/80 flex-grow text-sm leading-relaxed">
              {selectedStory.fullStory &&
                selectedStory.fullStory.split("\n\n").map((paragraph, index) => {
                  if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                    const content = paragraph.slice(2, -2);
                    const isSpeaker = content.includes(":");
                    if (isSpeaker) {
                      const [speaker, ...rest] = content.split(":");
                      return (
                        <p key={index} className="mb-6 leading-relaxed">
                          <strong className="text-brand-chili font-bold">{speaker}:</strong> {rest.join(":")}
                        </p>
                      );
                    }
                    return (
                      <h3 key={index} className="text-xl font-bold text-brand-brown mt-8 mb-4">
                        {content}
                      </h3>
                    );
                  }
                  if (paragraph.startsWith("*") && paragraph.endsWith("*")) {
                    return (
                      <p key={index} className="italic text-brand-brown/60 mb-6 text-center border-t border-brand-brown/10 pt-8 mt-12">
                        {paragraph.slice(1, -1)}
                      </p>
                    );
                  }

                  if (paragraph.startsWith("**") && paragraph.includes("**")) {
                    const endBoldIndex = paragraph.indexOf("**", 2);
                    if (endBoldIndex !== -1) {
                      const speaker = paragraph.substring(2, endBoldIndex);
                      const rest = paragraph.substring(endBoldIndex + 2);
                      return (
                        <p key={index} className="mb-6 leading-relaxed">
                          <strong className="text-brand-chili font-bold">{speaker}</strong>
                          {rest}
                        </p>
                      );
                    }
                  }

                  return (
                    <p key={index} className="mb-6 leading-relaxed">
                      {paragraph}
                    </p>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
