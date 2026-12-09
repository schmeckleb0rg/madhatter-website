"use client";

import { useState, useCallback } from "react";
import MediaUpload from "@/components/admin/MediaUpload";

type Props = {
  initialContent: Record<string, string>;
  initialImages: Record<string, string>;
};

type SaveStatus = "idle" | "saving" | "saved" | "error";

const inputClass =
  "w-full bg-off-white border border-charcoal/10 px-4 py-3 text-charcoal text-sm focus:outline-none focus:border-gold/50 transition-colors";
const labelClass = "block font-mono text-xs uppercase tracking-widest text-muted mb-1.5";

/* ─── Section wrapper with accordion ─── */
function Section({
  title,
  description,
  open,
  onToggle,
  status,
  onSave,
  children,
}: {
  title: string;
  description: string;
  open: boolean;
  onToggle: () => void;
  status: SaveStatus;
  onSave: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-charcoal/10">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-4 sm:px-6 py-4 text-left"
      >
        <div>
          <h2 className="text-base font-bold text-charcoal">{title}</h2>
          <p className="text-xs text-muted mt-0.5">{description}</p>
        </div>
        <svg
          className={`w-5 h-5 text-muted shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-4 sm:px-6 pb-6 space-y-4 border-t border-charcoal/5 pt-4">
          {children}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onSave}
              disabled={status === "saving"}
              className="px-5 py-2.5 bg-charcoal text-off-white text-sm font-medium hover:bg-charcoal-2 transition-colors disabled:opacity-50"
            >
              {status === "saving" ? "Saving..." : status === "saved" ? "Saved!" : "Save"}
            </button>
            {status === "error" && (
              <p className="text-xs" style={{ color: "#9C4A38" }}>Failed to save.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Helpers ─── */
async function saveContent(sectionKey: string, content: string): Promise<boolean> {
  const res = await fetch("/api/admin/content", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ page_key: "gallery", section_key: sectionKey, content }),
  });
  return res.ok;
}

async function saveImage(key: string, url: string): Promise<boolean> {
  const res = await fetch("/api/admin/site", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ [key]: url }),
  });
  return res.ok;
}

/* ─── Main Form ─── */
export default function MHGalleryForm({ initialContent, initialImages }: Props) {
  const [content, setContent] = useState<Record<string, string>>({ ...initialContent });
  const [images, setImages] = useState<Record<string, string>>({ ...initialImages });
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(["hero"]));
  const [statuses, setStatuses] = useState<Record<string, SaveStatus>>({});

  const c = (key: string) => content[key] ?? "";
  const setC = (key: string, val: string) => setContent((prev) => ({ ...prev, [key]: val }));
  const img = (key: string) => images[key] ?? "";
  const setImg = (key: string, val: string) => setImages((prev) => ({ ...prev, [key]: val }));

  const toggle = useCallback((id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const setStatus = (id: string, s: SaveStatus) => {
    setStatuses((prev) => ({ ...prev, [id]: s }));
    if (s === "saved") setTimeout(() => setStatuses((prev) => ({ ...prev, [id]: "idle" })), 2000);
  };

  /* Save helpers per section */
  async function saveSection(id: string, keys: string[], imageKeys?: { settingKey: string; value: string }[]) {
    setStatus(id, "saving");
    try {
      const promises: Promise<boolean>[] = keys.map((k) => saveContent(k, c(k)));
      if (imageKeys) {
        for (const ik of imageKeys) {
          promises.push(saveImage(ik.settingKey, ik.value));
        }
      }
      const results = await Promise.all(promises);
      setStatus(id, results.every(Boolean) ? "saved" : "error");
    } catch {
      setStatus(id, "error");
    }
  }

  return (
    <div className="space-y-4">

      {/* ── Hero ── */}
      <Section
        title="Hero"
        description="Top of page: pillars, headline, tagline, hero image"
        open={openSections.has("hero")}
        onToggle={() => toggle("hero")}
        status={statuses.hero ?? "idle"}
        onSave={() => saveSection("hero", ["hero_pillars", "hero_headline", "hero_subhead", "hero_tagline"], [
          { settingKey: "gallery_hero_image", value: img("gallery_hero_image") },
        ])}
      >
        <div>
          <label className={labelClass}>Pillars Line</label>
          <input className={inputClass} value={c("hero_pillars")} onChange={(e) => setC("hero_pillars", e.target.value)} placeholder="Entertainment · Art · Culture · Community · Opportunity" />
        </div>
        <div>
          <label className={labelClass}>Headline</label>
          <input className={inputClass} value={c("hero_headline")} onChange={(e) => setC("hero_headline", e.target.value)} placeholder="Mad Hatter Chicago" />
        </div>
        <div>
          <label className={labelClass}>Subheadline</label>
          <input className={inputClass} value={c("hero_subhead")} onChange={(e) => setC("hero_subhead", e.target.value)} placeholder="What Began as a Comedy Club Is Becoming Something Bigger." />
        </div>
        <div>
          <label className={labelClass}>Tagline</label>
          <input className={inputClass} value={c("hero_tagline")} onChange={(e) => setC("hero_tagline", e.target.value)} placeholder="From the Second City to the City of Second Chances." />
        </div>
        <MediaUpload label="Hero Image" value={img("gallery_hero_image")} onChange={(url) => setImg("gallery_hero_image", url)} folder="mh-gallery" hint="Displayed below tagline. Recommended: 1600 × 900 px" />
      </Section>

      {/* ── Vision ── */}
      <Section
        title="A Vision Bigger Than Ourselves"
        description="Opening vision statement"
        open={openSections.has("vision")}
        onToggle={() => toggle("vision")}
        status={statuses.vision ?? "idle"}
        onSave={() => saveSection("vision", ["vision"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={12} value={c("vision")} onChange={(e) => setC("vision", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Where It Began ── */}
      <Section
        title="Where It Began"
        description="Comedy origins story"
        open={openSections.has("where_it_began")}
        onToggle={() => toggle("where_it_began")}
        status={statuses.where_it_began ?? "idle"}
        onSave={() => saveSection("where_it_began", ["where_it_began"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={16} value={c("where_it_began")} onChange={(e) => setC("where_it_began", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Talent ── */}
      <Section
        title="Talent Is Everywhere. Opportunity Isn't."
        description="The access gap"
        open={openSections.has("talent")}
        onToggle={() => toggle("talent")}
        status={statuses.talent ?? "idle"}
        onSave={() => saveSection("talent", ["talent"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={12} value={c("talent")} onChange={(e) => setC("talent", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Date Night ── */}
      <Section
        title="Chicago's Ultimate Date-Night Destination"
        description="The entertainment experience"
        open={openSections.has("date_night")}
        onToggle={() => toggle("date_night")}
        status={statuses.date_night ?? "idle"}
        onSave={() => saveSection("date_night", ["date_night"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={12} value={c("date_night")} onChange={(e) => setC("date_night", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Five Experiences ── */}
      <Section
        title="Five Connected Experiences"
        description="Intro, 5 experience cards with images, outro"
        open={openSections.has("five_exp")}
        onToggle={() => toggle("five_exp")}
        status={statuses.five_exp ?? "idle"}
        onSave={() => saveSection("five_exp", ["five_exp_intro", "exp_comedy", "exp_piano", "exp_art", "exp_studios", "exp_experiences", "five_exp_outro"], [
          { settingKey: "gallery_exp_comedy_image", value: img("gallery_exp_comedy_image") },
          { settingKey: "gallery_exp_piano_image", value: img("gallery_exp_piano_image") },
          { settingKey: "gallery_exp_art_image", value: img("gallery_exp_art_image") },
          { settingKey: "gallery_exp_studios_image", value: img("gallery_exp_studios_image") },
          { settingKey: "gallery_exp_experiences_image", value: img("gallery_exp_experiences_image") },
        ])}
      >
        <div>
          <label className={labelClass}>Intro Text</label>
          <textarea className={inputClass} rows={3} value={c("five_exp_intro")} onChange={(e) => setC("five_exp_intro", e.target.value)} placeholder="At 1046 W. Kinzie Street..." />
        </div>

        <div className="border-t border-charcoal/5 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-gold mb-3">Comedy Club</p>
          <textarea className={inputClass} rows={4} value={c("exp_comedy")} onChange={(e) => setC("exp_comedy", e.target.value)} placeholder="Comedy Club description..." />
          <div className="mt-3">
            <MediaUpload label="Comedy Club Image" value={img("gallery_exp_comedy_image")} onChange={(url) => setImg("gallery_exp_comedy_image", url)} folder="mh-gallery" hint="Recommended: 800 × 450 px" />
          </div>
        </div>

        <div className="border-t border-charcoal/5 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-gold mb-3">Piano Bar</p>
          <textarea className={inputClass} rows={4} value={c("exp_piano")} onChange={(e) => setC("exp_piano", e.target.value)} placeholder="Piano Bar description..." />
          <div className="mt-3">
            <MediaUpload label="Piano Bar Image" value={img("gallery_exp_piano_image")} onChange={(url) => setImg("gallery_exp_piano_image", url)} folder="mh-gallery" hint="Recommended: 800 × 450 px" />
          </div>
        </div>

        <div className="border-t border-charcoal/5 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-gold mb-3">Fine Art</p>
          <textarea className={inputClass} rows={4} value={c("exp_art")} onChange={(e) => setC("exp_art", e.target.value)} placeholder="Fine Art description..." />
          <div className="mt-3">
            <MediaUpload label="Fine Art Image" value={img("gallery_exp_art_image")} onChange={(url) => setImg("gallery_exp_art_image", url)} folder="mh-gallery" hint="Recommended: 800 × 450 px" />
          </div>
        </div>

        <div className="border-t border-charcoal/5 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-gold mb-3">Creative Studios</p>
          <textarea className={inputClass} rows={4} value={c("exp_studios")} onChange={(e) => setC("exp_studios", e.target.value)} placeholder="Creative Studios description..." />
          <div className="mt-3">
            <MediaUpload label="Creative Studios Image" value={img("gallery_exp_studios_image")} onChange={(url) => setImg("gallery_exp_studios_image", url)} folder="mh-gallery" hint="Recommended: 800 × 450 px" />
          </div>
        </div>

        <div className="border-t border-charcoal/5 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-gold mb-3">Experiences</p>
          <textarea className={inputClass} rows={4} value={c("exp_experiences")} onChange={(e) => setC("exp_experiences", e.target.value)} placeholder="Experiences description..." />
          <div className="mt-3">
            <MediaUpload label="Experiences Image" value={img("gallery_exp_experiences_image")} onChange={(url) => setImg("gallery_exp_experiences_image", url)} folder="mh-gallery" hint="Recommended: 800 × 450 px" />
          </div>
        </div>

        <div className="border-t border-charcoal/5 pt-4">
          <label className={labelClass}>Outro Text</label>
          <textarea className={inputClass} rows={4} value={c("five_exp_outro")} onChange={(e) => setC("five_exp_outro", e.target.value)} placeholder="These are not five separate concepts..." />
        </div>
      </Section>

      {/* ── By Night / By Day ── */}
      <Section
        title="By Night / By Day"
        description="Dual-purpose venue vision"
        open={openSections.has("by_night_day")}
        onToggle={() => toggle("by_night_day")}
        status={statuses.by_night_day ?? "idle"}
        onSave={() => saveSection("by_night_day", ["by_night_day"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={14} value={c("by_night_day")} onChange={(e) => setC("by_night_day", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Arthur Williams ── */}
      <Section
        title="Arthur J. Williams Jr."
        description="The power of second chances"
        open={openSections.has("arthur")}
        onToggle={() => toggle("arthur")}
        status={statuses.arthur ?? "idle"}
        onSave={() => saveSection("arthur", ["arthur"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={14} value={c("arthur")} onChange={(e) => setC("arthur", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Keeping Talent ── */}
      <Section
        title="Keeping Chicago Talent in Chicago"
        description="Text and bullet-point goals"
        open={openSections.has("keeping_talent")}
        onToggle={() => toggle("keeping_talent")}
        status={statuses.keeping_talent ?? "idle"}
        onSave={() => saveSection("keeping_talent", ["keeping_talent", "keeping_talent_goals"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={10} value={c("keeping_talent")} onChange={(e) => setC("keeping_talent", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
        <div>
          <label className={labelClass}>Goals List</label>
          <textarea className={inputClass} rows={10} value={c("keeping_talent_goals")} onChange={(e) => setC("keeping_talent_goals", e.target.value)} placeholder="One goal per line..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">One goal per line. These appear as bullet points.</p>
        </div>
      </Section>

      {/* ── Collaboration ── */}
      <Section
        title="Collaboration Over Competition"
        description="Community culture"
        open={openSections.has("collaboration")}
        onToggle={() => toggle("collaboration")}
        status={statuses.collaboration ?? "idle"}
        onSave={() => saveSection("collaboration", ["collaboration"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={10} value={c("collaboration")} onChange={(e) => setC("collaboration", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Business Purpose ── */}
      <Section
        title="A Successful Business With a Greater Purpose"
        description="Commercial foundation"
        open={openSections.has("business_purpose")}
        onToggle={() => toggle("business_purpose")}
        status={statuses.business_purpose ?? "idle"}
        onSave={() => saveSection("business_purpose", ["business_purpose"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={12} value={c("business_purpose")} onChange={(e) => setC("business_purpose", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Community ── */}
      <Section
        title="Investing in the Community Around Us"
        description="Neighborhood impact"
        open={openSections.has("community")}
        onToggle={() => toggle("community")}
        status={statuses.community ?? "idle"}
        onSave={() => saveSection("community", ["community"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={10} value={c("community")} onChange={(e) => setC("community", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Second Chances ── */}
      <Section
        title="From the Second City to the City of Second Chances"
        description="Core movement statement + featured image"
        open={openSections.has("second_chances")}
        onToggle={() => toggle("second_chances")}
        status={statuses.second_chances ?? "idle"}
        onSave={() => saveSection("second_chances", ["second_chances"], [
          { settingKey: "gallery_second_chances_image", value: img("gallery_second_chances_image") },
        ])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={16} value={c("second_chances")} onChange={(e) => setC("second_chances", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
        <MediaUpload label="Second Chances Image" value={img("gallery_second_chances_image")} onChange={(url) => setImg("gallery_second_chances_image", url)} folder="mh-gallery" hint="Displayed between heading and footer. Recommended: 1600 × 900 px" />
      </Section>

      {/* ── Movement ── */}
      <Section
        title="A Movement Beyond Our Four Walls"
        description="Broader impact vision"
        open={openSections.has("movement")}
        onToggle={() => toggle("movement")}
        status={statuses.movement ?? "idle"}
        onSave={() => saveSection("movement", ["movement"])}
      >
        <div>
          <label className={labelClass}>Content</label>
          <textarea className={inputClass} rows={12} value={c("movement")} onChange={(e) => setC("movement", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
      </Section>

      {/* ── Manifesto ── */}
      <Section
        title="Our Manifesto"
        description="Core beliefs, one per line"
        open={openSections.has("manifesto")}
        onToggle={() => toggle("manifesto")}
        status={statuses.manifesto ?? "idle"}
        onSave={() => saveSection("manifesto", ["manifesto"])}
      >
        <div>
          <label className={labelClass}>Beliefs</label>
          <textarea className={inputClass} rows={16} value={c("manifesto")} onChange={(e) => setC("manifesto", e.target.value)} placeholder="We believe talent is everywhere, but opportunity is not.&#10;We believe creativity deserves to be seen..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">One belief per line. Each line becomes a manifesto entry.</p>
        </div>
      </Section>

      {/* ── Invitation ── */}
      <Section
        title="An Invitation to Build Something Extraordinary"
        description="Call to action and summary"
        open={openSections.has("invitation")}
        onToggle={() => toggle("invitation")}
        status={statuses.invitation ?? "idle"}
        onSave={() => saveSection("invitation", ["invitation", "invitation_summary"])}
      >
        <div>
          <label className={labelClass}>Main Content</label>
          <textarea className={inputClass} rows={12} value={c("invitation")} onChange={(e) => setC("invitation", e.target.value)} placeholder="Enter section content..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Use blank lines to separate paragraphs.</p>
        </div>
        <div>
          <label className={labelClass}>Summary Box Text</label>
          <textarea className={inputClass} rows={6} value={c("invitation_summary")} onChange={(e) => setC("invitation_summary", e.target.value)} placeholder="Mad Hatter is an entertainment destination..." />
          <p className="font-mono text-[10px] text-muted/70 mt-1">Appears in the highlighted box at the bottom.</p>
        </div>
      </Section>
    </div>
  );
}
