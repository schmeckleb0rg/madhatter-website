import { supabase } from "@/lib/supabase";
import Image from "next/image";

export const revalidate = 60;

/* ─── Data fetching ─── */

const GALLERY_IMAGE_KEYS = [
  "gallery_hero_image",
  "gallery_exp_comedy_image",
  "gallery_exp_piano_image",
  "gallery_exp_art_image",
  "gallery_exp_studios_image",
  "gallery_exp_experiences_image",
  "gallery_second_chances_image",
];

async function getSettings() {
  const { data } = await supabase
    .from("site_settings")
    .select("key, value")
    .in("key", [
      "social_instagram",
      "social_tiktok",
      "social_facebook",
      "social_youtube",
      ...GALLERY_IMAGE_KEYS,
    ]);

  const s: Record<string, string> = {};
  (data ?? []).forEach((row: { key: string; value: string }) => {
    if (row.value) s[row.key] = row.value;
  });
  return s;
}

async function getGalleryContent() {
  const { data } = await supabase
    .from("page_content")
    .select("section_key, content")
    .eq("page_key", "gallery");

  const content: Record<string, string> = {};
  (data ?? []).forEach((row: { section_key: string; content: string }) => {
    if (row.content) content[row.section_key] = row.content;
  });
  return content;
}

/* ─── Defaults ─── */

const DEFAULTS: Record<string, string> = {
  hero_pillars: "Entertainment · Art · Culture · Community · Opportunity",
  hero_headline: "Mad Hatter Chicago",
  hero_subhead: "What Began as a Comedy Club Is Becoming Something Bigger.",
  hero_tagline: "From the Second City to the City of Second Chances.",

  vision: `What if a business could be measured not only by what it earns, but by the opportunities it creates for others?

What if an entertainment destination could also help people discover their potential, rebuild their confidence, form meaningful connections and take the next step toward their dreams?

What if we brought together people from different backgrounds and industries around a shared belief in creativity, collaboration and human potential?

And what if we built it right here in Chicago?

That is the vision behind Mad Hatter Chicago.

We are creating more than an entertainment destination. We are building a place where creativity is celebrated, individuality is welcomed, collaboration is encouraged and people are given room to grow.

But the vision began with something more familiar.`,

  where_it_began: `Mad Hatter began with a clear ambition: to create one of Chicago's premier comedy clubs and an unforgettable date-night destination in the heart of Fulton Market.

As the concept took shape, we saw the potential to build something with a much broader purpose.

It began with our respect for comedians.

Stand-up comedy is among the most direct, honest and vulnerable forms of artistic expression. A comedian steps onto a stage with little more than a microphone, a point of view and the courage to connect with a room full of strangers.

There is no band, supporting cast or elaborate production to hide behind.

Comedians turn their observations, insecurities, setbacks and personal experiences into something that can make other people feel better. There is something remarkable about that.

A person may be navigating one of the hardest chapters of their life and still find the courage to step onstage and make an audience laugh. That deserves respect.

Behind every performance are hours of writing, rehearsing, refining, taking risks and learning to face rejection. The work continues long after the applause ends.

Audiences see the moment onstage. They don't always see everything it took to get there.

Comedy is an art form. Comedians deserve to be recognized, respected and given opportunities to develop their craft.

We wanted Mad Hatter to be a place that values the artist as much as the performance—a venue where comedians feel respected, supported and equipped to grow.

Then we asked ourselves a bigger question: Why stop with comedy?`,

  talent: `Chicago is rich with creative talent: artists, musicians, actors, entertainers, entrepreneurs, filmmakers, photographers, podcasters and creators of every kind.

Many have spent years developing their abilities without finding the audience, resources or recognition to take the next step.

Some work multiple jobs while pursuing a passion. Some lack access to professional facilities or the means to invest in their ideas. Others have faced repeated rejection, lack the right connections or have simply never had someone open a door.

Their circumstances differ, but a common barrier often remains. The talent is there. So are the passion and determination.

What is often missing is access.

We began to see that one of the most valuable things Mad Hatter could offer Chicago's creative community was not simply funding. It was access to the tools and relationships that help talent move forward.

Access to professional spaces. Access to audiences. Access to mentors, collaborators and meaningful relationships. Access to people who can help turn an idea into something real.

What if we brought those resources together in one place?

That question transformed Mad Hatter from a comedy club concept into a much larger vision.`,

  date_night: `Entertainment remains at the heart of Mad Hatter.

We are creating a distinctive night out that brings together nationally touring comedians, an elevated piano-bar experience, fine art, exceptional cocktails and the remarkable restaurants of Fulton Market.

Picture the evening: dinner at a neighborhood restaurant, a short walk to Mad Hatter, a chance to experience the gallery, cocktails and live piano, followed by a comedy show.

We want to create the kind of night that brings people closer. In lives crowded by work, technology and everyday demands, people need places that invite them to put their phones away, be present and enjoy one another.

A place to celebrate birthdays, anniversaries and milestones. To reconnect, meet friends or make new ones. To step away from the routine and share an experience worth remembering.

Our beverage program will include a thoughtfully selected menu of small bites—enough to complement the experience without competing with the restaurants that make Fulton Market a dining destination.

We want guests to enjoy Mad Hatter and continue supporting the neighborhood around us.

Our ambition goes beyond selling tickets or serving drinks. We want every guest to leave happier than when they arrived.`,

  five_exp_intro: "At 1046 W. Kinzie Street in the heart of Fulton Market, our approximately 8,700-square-foot venue is being developed to bring entertainment, art, culture and creative opportunity together under one roof.",

  exp_comedy: "The foundation of Mad Hatter. A premier stand-up comedy destination featuring nationally touring comedians while giving emerging performers access to a professional stage, live audiences and the opportunity to develop their craft. We want comedians to see Mad Hatter as more than a place to book a show. We want it to be a venue where they are respected as artists, supported in their development and welcomed as part of a creative community.",

  exp_piano: "An elevated cocktail and live-music experience that celebrates musicians, encourages conversation and gives guests another reason to come together. The piano bar complements the comedy experience while creating its own platform for live performance, artistic expression and connection.",

  exp_art: "Featuring the work and gallery of Arthur J. Williams Jr., our fine-art experience will celebrate the artwork and the stories, experiences and personal journeys behind it. We want guests to connect with the artist as well as the art\u2014and to see how creativity can become a powerful expression of change, resilience and possibility.",

  exp_studios: "Dedicated podcasting and content-creation facilities that give Chicago creators access to professional tools and production resources. We envision comedians, musicians, artists, filmmakers, entrepreneurs and other creators using these spaces to develop ideas, produce original content, collaborate and reach new audiences.",

  exp_experiences: "A flexible setting for corporate events, private celebrations, product launches, brand experiences, fundraisers, networking and creative collaborations. These experiences will introduce Mad Hatter to new audiences, build valuable relationships and create revenue that supports the broader vision.",

  five_exp_outro: `These are not five separate concepts under one roof. They are five connected experiences, united by entertainment, creativity, community and opportunity.

Each strengthens the others. Together, they create a destination with a purpose and possibilities greater than any single offering.`,

  by_night_day: `One of Mad Hatter's greatest opportunities is the ability to make the space work beyond evening entertainment.

A professional stage, green room, piano bar, fine-art gallery and content studios represent a powerful collection of creative resources. Those resources shouldn't sit idle when Chicago is full of people who could put them to use.

We envision Mad Hatter as an active, collaborative environment during the day—a place where people across creative fields can meet, exchange ideas and help one another move forward.

A comedian might work with a filmmaker to develop an original series. A musician could collaborate with a creator to reach a new audience. An artist and an entrepreneur might build a product together. A podcaster could introduce the city to an undiscovered talent. An established performer could mentor someone just starting out.

The possibilities begin when people who might never otherwise meet find themselves in the same room.

Those are the connections we want Mad Hatter to make possible.

Sometimes the most valuable resource isn't money. It's an introduction, a conversation, a mentor, a piece of equipment or access to the right room at the right time.

We want Mad Hatter to be that room.

By night, we entertain. By day, we open doors.`,

  arthur: `Arthur J. Williams Jr. embodies many of the ideas at the heart of Mad Hatter.

His journey—from a nationally known counterfeiter to a working fine artist—is a story of reinvention, perseverance and the possibility of change.

While incarcerated, Arthur discovered a passion for painting and began channeling his abilities into art. He went on to build a career as an artist and gallery owner.

His story has attracted national attention. But what matters most to us is what it represents.

It is a reminder that a person's future does not have to be limited by their past.

Imagine if Arthur had been defined forever by his worst decisions. The work might never have been created, the people it has reached might never have encountered it, and an important story of transformation might never have been shared.

Arthur's journey shows what can happen when talent, determination and opportunity meet. It reminds us that creativity can emerge in unexpected places—and that people can change.

Bringing Arthur's gallery to Mad Hatter is about more than exhibiting remarkable artwork.

It is an opportunity to introduce guests to the person behind the work, share the journey that shaped it and encourage others who are looking for a chance to begin again.

Arthur's story gives a human face to the idea of second chances.

It demonstrates what can become possible when talent is recognized and given room to grow.

And Chicago is full of other stories—and talents—still waiting for their opportunity.`,

  keeping_talent: `Chicago has helped shape some of the world's most recognizable comedians, actors, musicians, artists and entertainers. Creativity is part of this city's identity.

Yet too many people believe they must leave for Los Angeles, New York or somewhere else to find the resources and opportunities to advance.

We want to help change that.

We want emerging artists to see a future here. We want established professionals to share their experience with the next generation. We want entrepreneurs to find collaborators in their own neighborhoods. And we want Chicago creators to have more of the tools, relationships and audiences they need to build sustainable careers without leaving the city they call home.

Mad Hatter cannot solve that challenge alone. But we can help create a place to start.`,

  keeping_talent_goals: `Develop their craft and showcase their talent.
Access professional performance and production facilities.
Create podcasts, videos and original content.
Collaborate across different creative industries.
Develop their personal brands and grow their audiences.
Connect with potential clients, partners and investors.
Build meaningful relationships and access mentorship.
Gain exposure and discover new career opportunities.
Share their experiences and contribute to the success of others.`,

  collaboration: `We believe one person's success does not have to come at another person's expense.

Too often, opportunity is treated as scarce. People guard relationships, hold back knowledge and see someone else's progress as a threat.

We want to create a different culture.

What if experienced professionals shared what they know? What if emerging talent was welcomed rather than viewed as competition? What if businesses combined their strengths to create opportunities for everyone involved? What if helping someone else succeed became part of how we measured our own success?

A community is defined not only by the talent within it, but by the willingness of its members to share, support and create with one another.

We want Mad Hatter to bring together people who understand that opening a door for someone else does not close one for you.

When one person succeeds, the relationships, audiences and opportunities created can benefit the entire community.

That is how a network becomes a community—and how a community builds lasting momentum.`,

  business_purpose: `Purpose matters, but purpose alone does not sustain a business.

To make a lasting impact, Mad Hatter must first become a financially sound, commercially successful entertainment destination.

We are building a business designed to generate revenue, create jobs, deliver value to partners and provide a foundation for long-term growth.

Comedy tickets, beverage service, corporate events, private experiences and strategic brand partnerships are intended to create the commercial foundation for the broader vision.

Our investment in Chicago's creative community can also strengthen the business: building authentic relationships, introducing new audiences, generating original content and giving Mad Hatter a distinct identity.

Commercial success and community impact are not competing goals. They can reinforce one another.

The business sustains the mission. The mission gives the business a reason to matter beyond its own walls.

We know we cannot build every part of this vision at once. It will take time, discipline, responsible leadership, strategic partnerships and continued investment.

Our priority is to build a strong operating foundation, then expand thoughtfully as the business grows.

We want to show that profitability and purpose can work together—and that investing in people can also be an investment in the long-term strength of a business.`,

  community: `We want Mad Hatter to contribute to the economic and cultural vitality of Fulton Market and the greater Chicago community.

We will encourage guests to dine at neighborhood restaurants, work with local businesses, showcase local talent and make our space available for community events and fundraisers. Our goal is for the value we create to reach beyond our own doors.

The restaurants, hospitality businesses, artists, entrepreneurs, entertainment venues and community organizations around us are not simply neighbors. They are potential partners.

When the neighborhood thrives, Mad Hatter has more room to thrive as well.

Our ambition is not just to build a successful Chicago business. It is to build a business that contributes to Chicago's success.

Being part of a community means investing in its future and giving something meaningful back.`,

  second_chances: `For generations, Chicago has carried the nickname the Second City. We see an opportunity to give that phrase a new meaning.

The City of Second Chances.

A city where emerging artists get their first opportunity. Where established performers can reinvent themselves. Where people who have faced setbacks can begin again. Where creativity is celebrated, talent is recognized and people are seen for what they can become—not only for where they have been.

Second chances are about more than redemption.

They are also about people who have been overlooked, underestimated, rejected or misunderstood—or who simply have never had the chance to show what they can do.

This movement is for the comedian still searching for an audience; the musician waiting to be discovered; the actor hearing one more no; the artist without a place to create; the entrepreneur learning from failure; the professional ready for a new beginning; and anyone determined to become more than their circumstances suggest.

It is for the person who has wondered what might have been possible if someone had simply opened a door.

Some extraordinary talent is found in people who have faced adversity, disappointment and failure—and found the courage to keep going.

Those experiences need not be the end of a story. They can become sources of insight, creativity, strength and connection.

Sometimes the distance between where someone is and where they could be is one meaningful opportunity.

A stage. An introduction. A conversation. A mentor. Someone who recognizes potential before the rest of the world does.

We want Mad Hatter to be a place where those moments can happen.`,

  movement: `The City of Second Chances should never belong to Mad Hatter alone.

It is an idea we hope Chicago businesses, organizations, artists, community leaders and individuals will make their own.

We want to share stories of resilience, showcase undiscovered talent and create more opportunities for mentorship, collaboration and entrepreneurship.

We envision original documentaries, creative showcases, artist interviews, community initiatives and events that bring attention to remarkable people and stories that deserve a wider audience.

We want people who have benefited from an opportunity to think about how they can create one for someone else.

Most successful people can point to a moment when someone believed in them, took a chance or opened a door that changed their path.

What if we created more of those moments?

Imagine what could happen if an entire community embraced that idea.

Mad Hatter cannot transform a city on its own. But meaningful movements begin when people decide that something better is possible—and take the first steps to make it real.

We intend to be among them.`,

  manifesto: `We believe talent is everywhere, but opportunity is not.
We believe creativity deserves to be seen and celebrated, wherever it comes from and whoever brings it to life.
We believe comedians are artists.
We believe music, laughter and artistic expression bring people together.
We believe failure is not final.
We believe rejection does not define a person's potential.
We believe people should be recognized for who they can become, not judged only by who they once were.
We believe collaboration creates more possibility than competition.
We believe one person's success can open doors for others.
We believe Chicago's creative talent should have the resources and opportunities to build meaningful careers here.
We believe successful businesses have a responsibility—and an opportunity—to contribute to the communities that support them.
We believe a stage can change a life, a conversation can open a door and an introduction can change someone's direction.
We believe everyone deserves someone who sees their potential.`,

  invitation: `Whether you are an artist, entertainer, entrepreneur, investor, business owner, community leader, creative professional or simply someone who believes in the potential of others, there is a place for you in this vision.

Come laugh with us. Create with us. Share your story. Introduce us to talent the city should know. Collaborate, contribute and help open a door for someone waiting for an opportunity.

Join a community that measures success not only by what each of us achieves, but by what we make possible together.

We want Mad Hatter to become one of Chicago's premier entertainment destinations. We want to build a distinctive brand and a destination that draws guests from across the city, the region and the country.

But we will measure our legacy in another way, too: by the people whose lives move forward because they found an opportunity here.

An introduction that became a career. A performance that became a breakthrough. A conversation that became a partnership. Someone who found the confidence to try again because another person believed in them.

That is the legacy we hope to create.`,

  invitation_summary: `Mad Hatter is an entertainment destination, a platform for creativity, a home for Chicago talent, a community built around opportunity and a business with a greater purpose.

We want to build something Chicago doesn't simply recognize, but something it is proud to call its own.

We set out to build a comedy club. Along the way, we saw the possibility of building a community. Now, we're working to build a movement.`,
};

/* ─── Helpers ─── */

function renderParagraphs(text: string, className: string = "text-[#C4BDA8]") {
  return text.split(/\n\n+/).filter(Boolean).map((p, i) => (
    <p key={i} className={`text-base md:text-lg leading-relaxed font-light ${className}`}>
      {p.trim()}
    </p>
  ));
}

/* ─── Reusable section components ─── */

function SectionDivider() {
  return <div className="w-16 h-px bg-gold/40 mx-auto" />;
}

function GoldRule() {
  return <div className="w-24 h-px bg-gold/30 mx-auto my-2 md:my-3" />;
}

/* ─── Experience Card ─── */
function ExperienceCard({
  title,
  subtitle,
  description,
  imageUrl,
  delay,
}: {
  title: string;
  subtitle: string;
  description: string;
  imageUrl?: string;
  delay: number;
}) {
  return (
    <div
      className="group relative bg-[#161412] border border-gold/10 hover:border-gold/30 transition-all duration-500 overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
    >
      {imageUrl && (
        <div className="relative aspect-[16/9] bg-[#0D0C0A]">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
          />
        </div>
      )}
      <div className="p-8 md:p-10">
        <div className="absolute top-0 left-0 w-12 h-px bg-gold/40 group-hover:w-full transition-all duration-700" />
        <p className="font-mono text-[10px] tracking-[0.35em] uppercase text-gold/60 mb-3">
          {subtitle}
        </p>
        <h3 className="font-display text-xl md:text-2xl font-light text-[#F0ECE3] mb-4 leading-snug">
          {title}
        </h3>
        <p className="text-sm text-[#A8A092] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

/* ─── Manifesto Line ─── */
function ManifestoLine({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-base md:text-lg text-[#C4BDA8] leading-relaxed py-2 border-b border-gold/5 last:border-0">
      {children}
    </p>
  );
}

export default async function MadHatterPage() {
  const [settings, galleryContent] = await Promise.all([getSettings(), getGalleryContent()]);

  /* Content helper: DB value or default */
  const c = (key: string) => galleryContent[key] || DEFAULTS[key] || "";

  const socials = [
    { key: "instagram", url: settings.social_instagram, label: "Instagram", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
    { key: "tiktok", url: settings.social_tiktok, label: "TikTok", icon: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
    { key: "facebook", url: settings.social_facebook, label: "Facebook", icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
    { key: "youtube", url: settings.social_youtube, label: "YouTube", icon: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z M9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
  ].filter((s) => s.url);

  /* Parse lists */
  const goals = c("keeping_talent_goals").split("\n").filter((l: string) => l.trim());
  const manifestoLines = c("manifesto").split("\n").filter((l: string) => l.trim());

  return (
    <div className="bg-[#0D0C0A] text-[#F0ECE3] min-h-screen">

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="grain absolute inset-0 pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full bg-gold/[0.04] blur-[120px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-6 py-20">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.4em] uppercase text-gold/70 mb-10">
            {c("hero_pillars")}
          </p>

          <Image
            src="/MH LOGO 2.png"
            alt="Mad Hatter Chicago"
            width={320}
            height={240}
            className="w-auto h-auto max-w-[240px] sm:max-w-[320px] object-contain mb-10 drop-shadow-lg"
            priority
          />

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] mb-6">
            {c("hero_headline")}
          </h1>

          <p className="font-display text-lg sm:text-xl md:text-2xl font-light text-[#C4BDA8] max-w-2xl leading-relaxed italic mb-4">
            {c("hero_subhead")}
          </p>

          <p className="font-display text-base sm:text-lg text-gold/80 font-light">
            {c("hero_tagline")}
          </p>

          <div className="w-16 h-px bg-gold/40 my-10" />

          <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#7A7264]">
            1046 W. Kinzie Street&ensp;|&ensp;Fulton Market&ensp;|&ensp;Chicago
          </p>
        </div>

        {/* Hero image */}
        {settings.gallery_hero_image && (
          <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pb-12">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={settings.gallery_hero_image}
                alt="Mad Hatter Chicago"
                fill
                className="object-cover opacity-80"
                sizes="(max-width: 768px) 100vw, 896px"
                unoptimized
              />
            </div>
          </div>
        )}

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/40">
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7" />
          </svg>
        </div>
      </section>

      {/* Visual concepts disclaimer */}
      <div className="text-center px-6 py-6">
        <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#5A5347]">
          Visual concepts illustrate the proposed vision, not actual venue photography or artwork.
        </p>
      </div>

      {/* ═══ A VISION BIGGER THAN OURSELVES ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            A Vision Bigger<br />
            <span className="text-gold">Than Ourselves</span>
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("vision"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ WHERE IT BEGAN ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            Where It<br />
            <span className="text-gold">Began</span>
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("where_it_began"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ TALENT IS EVERYWHERE ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            Talent Is Everywhere.<br />
            <span className="text-gold">Opportunity Isn&apos;t.</span>
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("talent"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ DATE NIGHT ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            Chicago&apos;s Ultimate<br />
            <span className="text-gold">Date-Night Destination</span>
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("date_night"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ FIVE CONNECTED EXPERIENCES ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-4 leading-tight">
            One Destination.<br />
            <span className="text-gold">Five Connected Experiences.</span>
          </h2>
          <p className="text-center text-sm text-[#7A7264] max-w-2xl mx-auto mb-16">
            {c("five_exp_intro")}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ExperienceCard subtitle="Comedy Club" title="Mad Hatter | Comedy Club" description={c("exp_comedy")} imageUrl={settings.gallery_exp_comedy_image} delay={0} />
            <ExperienceCard subtitle="Piano Bar" title="Mad Hatter | Piano Bar" description={c("exp_piano")} imageUrl={settings.gallery_exp_piano_image} delay={100} />
            <ExperienceCard subtitle="Fine Art" title="Mad Hatter | Fine Art" description={c("exp_art")} imageUrl={settings.gallery_exp_art_image} delay={200} />
            <ExperienceCard subtitle="Creative Studios" title="Mad Hatter | Creative Studios" description={c("exp_studios")} imageUrl={settings.gallery_exp_studios_image} delay={300} />
            <div className="md:col-span-2">
              <ExperienceCard subtitle="Experiences" title="Mad Hatter | Experiences" description={c("exp_experiences")} imageUrl={settings.gallery_exp_experiences_image} delay={400} />
            </div>
          </div>

          <div className="mt-16 max-w-3xl mx-auto text-center space-y-4">
            {renderParagraphs(c("five_exp_outro"), "text-[#C4BDA8]")}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ BY NIGHT / BY DAY ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light leading-tight mb-4">
            By Night, an Entertainment Destination.
          </h2>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light leading-tight text-gold mb-12">
            By Day, a Home for Creativity.
          </h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-6">
          {renderParagraphs(c("by_night_day"))}
        </div>
      </section>

      <GoldRule />

      {/* ═══ ARTHUR J. WILLIAMS JR. ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            Arthur J. Williams Jr.<br />
            <span className="text-gold">The Power of Second Chances</span>
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("arthur"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ KEEPING CHICAGO TALENT ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            Keeping Chicago Talent<br />
            <span className="text-gold">in Chicago</span>
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("keeping_talent"))}
          </div>

          {/* Goals grid */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {goals.map((goal: string, i: number) => (
              <div key={i} className="flex items-start gap-3 py-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gold/50 mt-2 shrink-0" />
                <p className="text-sm text-[#A8A092] leading-relaxed">{goal.trim()}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 space-y-6">
            {renderParagraphs(`We want to make it easier for people in different creative fields to find one another and work together.

A comedian should be able to create with an artist. An artist should be able to build with an entrepreneur. An entrepreneur should be able to partner with a musician, filmmaker or content creator.

Fresh ideas often emerge when people with different skills and perspectives come together.

We want those connections to happen naturally at Mad Hatter.`)}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ COLLABORATION OVER COMPETITION ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            Collaboration Over Competition
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("collaboration"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ A SUCCESSFUL BUSINESS WITH A GREATER PURPOSE ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            A Successful Business<br />
            <span className="text-gold">With a Greater Purpose</span>
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("business_purpose"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ INVESTING IN THE COMMUNITY ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            Investing in the Community Around Us
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("community"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ FROM THE SECOND CITY TO THE CITY OF SECOND CHANCES ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-center mb-4 leading-tight">
            From the Second City
          </h2>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-center mb-12 leading-tight text-gold">
            to the City of Second Chances.
          </h2>

          {/* Second chances image — below the heading */}
          {settings.gallery_second_chances_image && (
            <div className="relative w-full max-w-4xl mx-auto mb-12">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={settings.gallery_second_chances_image}
                  alt="From the Second City to the City of Second Chances"
                  fill
                  className="object-cover opacity-80"
                  sizes="(max-width: 768px) 100vw, 896px"
                  unoptimized
                />
              </div>
            </div>
          )}

          <div className="space-y-6">
            {renderParagraphs(c("second_chances"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ A MOVEMENT BEYOND OUR FOUR WALLS ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            A Movement That Reaches<br />
            Beyond Our Four Walls
          </h2>
          <div className="space-y-6">
            {renderParagraphs(c("movement"))}
          </div>
        </div>
      </section>

      <GoldRule />

      {/* ═══ OUR MANIFESTO ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            Our<br />
            <span className="text-gold">Manifesto</span>
          </h2>

          <div className="mt-12 space-y-1">
            {manifestoLines.map((line: string, i: number) => (
              <ManifestoLine key={i}>{line.trim()}</ManifestoLine>
            ))}
          </div>

          <p className="font-display text-xl md:text-2xl text-[#F0ECE3] text-center mt-12 leading-relaxed">
            That is why we are building Mad Hatter.
          </p>
        </div>
      </section>

      <GoldRule />

      {/* ═══ AN INVITATION ═══ */}
      <section className="px-6 py-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 leading-tight">
            An Invitation to Build<br />
            <span className="text-gold">Something Extraordinary</span>
          </h2>

          <div className="space-y-6">
            {renderParagraphs(c("invitation"))}
          </div>

          {/* Summary statement */}
          <div className="mt-16 p-8 md:p-12 border border-gold/15 bg-gold/[0.03] text-center space-y-4">
            {renderParagraphs(c("invitation_summary"), "text-[#C4BDA8]")}
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="border-t border-gold/10 mt-8">
        <div className="max-w-4xl mx-auto px-6 py-6 md:py-8 text-center">
          <Image
            src="/MH LOGO 2.png"
            alt="Mad Hatter Chicago"
            width={200}
            height={150}
            className="w-auto h-auto max-w-[160px] sm:max-w-[200px] object-contain mx-auto mb-8"
          />

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-light mb-3">
            Mad Hatter Chicago
          </h2>

          <p className="font-display text-base sm:text-lg text-gold/80 italic mb-8">
            From the Second City to the City of Second Chances.
          </p>

          <p className="font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#7A7264] mb-10">
            1046 W. Kinzie Street&ensp;|&ensp;Fulton Market&ensp;|&ensp;Chicago
          </p>

          {/* Social links */}
          {socials.length > 0 && (
            <div className="flex items-center justify-center gap-5 mb-10">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-[#7A7264] hover:text-gold transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          )}

          <div className="w-16 h-px bg-gold/20 mx-auto mb-8" />

          <p className="text-xs text-[#5A5347]">
            &copy; {new Date().getFullYear()} Mad Hatter Chicago. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
