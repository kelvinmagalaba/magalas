"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SERVICES_MEGA, whatsappLink } from "@/lib/data";
import { specialties, steps } from "@/lib/studio";
import { useLanguage } from "./LanguageContext";
import { Arrow, ArrowUpRight, WhatsAppIcon } from "./ui";
import Explorer from "./Explorer";
import { MotionLab } from "./MotionLab";

const scenes = [
  [
    "hero/savara.webp",
    "Savara",
    "Website concept",
    "Dhana ya tovuti",
    "A safari website on a laptop and a phone",
  ],
  [
    "projects/proj-joyvite.jpg",
    "JoyVite",
    "Event platform",
    "Mfumo wa matukio",
    "Mobile event invitations and replies",
  ],
  [
    "projects/proj-messaging.jpg",
    "Bulk SMS",
    "Business software",
    "Programu ya biashara",
    "A business messaging dashboard",
  ],
];
const count = (i: number) => String(i + 1).padStart(2, "0");
function Action({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="mx-line">
      {children}
      <ArrowUpRight size={20} />
    </Link>
  );
}
function Title({
  label,
  text,
  children,
}: {
  label: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-heading" data-reveal="">
      <div>
        <p className="mx-label">{label}</p>
        <h2>{text}</h2>
      </div>
      {children}
    </div>
  );
}
function Flower() {
  return (
    <svg className="mx-flower" viewBox="-50 -50 100 100" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          d="M-4-47H4L3-6H-3Z"
          transform={"rotate(" + i * 22.5 + ")"}
        />
      ))}
    </svg>
  );
}
function Cover() {
  const sw = useLanguage().lang === "sw";
  const track = useRef<HTMLElement>(null);
  const [i, set] = useState(0);
  const touch = useRef(0);
  const [src, name, label, local, alt] = scenes[i];
  const words = sw
    ? ["Tunabuni", "na kujenga", "teknolojia"]
    : ["We build", "digital", "experiences"];
  useEffect(() => {
    const el = track.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const touchDevice = matchMedia("(pointer: coarse)");
    let frame = 0;
    function paint() {
      frame = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < -100) return;
      el.style.setProperty(
        "--travel",
        String(
          reduced.matches ? 0 : Math.min(1, Math.max(0, -r.top / r.height)),
        ),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function move(e: PointerEvent) {
      if (reduced.matches || touchDevice.matches) return;
      el.style.setProperty("--dx", (e.clientX / innerWidth - 0.5) * 16 + "px");
      el.style.setProperty("--dy", (e.clientY / innerHeight - 0.5) * 13 + "px");
    }
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    el.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      el.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <section className="mx-cover" ref={track} aria-label="MAGALAS">
      <div className="mx-copyblock">
        <p className="mx-label">
          {sw
            ? "Wakala wa kidijitali na jukwaa la ubunifu"
            : "Digital agency & creative platform"}
        </p>
        <h1 aria-label={words.join(" ") + "."}>
          {words.map((row, j) => (
            <span className="mx-mask" key={row} aria-hidden="true">
              {row.split(" ").map((word, n) => (
                <span
                  key={word}
                  style={{
                    animationDelay:
                      140 + (j === 0 ? n : j + 1 + n) * 108 + "ms",
                  }}
                >
                  {n > 0 ? " " : ""}
                  {word}
                  {j === 2 ? "." : ""}
                </span>
              ))}
              {j === 1 && <Flower />}
            </span>
          ))}
        </h1>
        <p className="mx-deck">
          {sw
            ? "Tunatengeneza tovuti, mifumo ya biashara na utambulisho wa chapa. Pia tunatoa zana na mifano kwa wabunifu."
            : "We design websites, build business software and create brand identities. We also make tools for designers and developers."}
        </p>
        <div className="mx-pair">
          <Link href="#work" className="mx-btn">
            {sw ? "Ona miradi yetu" : "Explore Our Work"}
            <ArrowUpRight size={21} />
          </Link>
          <a className="mx-line" href="#explore">
            {sw ? "Tovuti na zana" : "Explore Websites & Tools"}
            <Arrow size={19} />
          </a>
        </div>
      </div>
      <div
        className="mx-art"
        onTouchStart={(e) => (touch.current = e.touches[0].pageX)}
        onTouchEnd={(e) => {
          const diff = e.changedTouches[0].pageX - touch.current;
          if (Math.abs(diff) > 55) set((i + (diff > 0 ? 2 : 1)) % 3);
        }}
      >
        <div className="mx-lensbox" key={src}>
          <img
            width="1254"
            height="1254"
            alt={alt}
            src={"/images/" + src}
            fetchPriority="high"
          />
        </div>
      </div>
      <a className="mx-scroll" href="#explore">
        <span>
          <Arrow size={19} />
        </span>
        {sw ? "Sogeza chini" : "Scroll to explore"}
      </a>
      <div className="mx-caption">
        <span className="mx-index">
          {count(i)}
          <i>
            <b style={{ width: ((i + 1) * 100) / 3 + "%" }} />
          </i>
          03
        </span>
        <p aria-live="polite">
          <b>{name}</b>
          <span>　/　</span>
          {sw ? local : label}
        </p>
        <button
          className="mx-round"
          aria-label="Previous scene"
          onClick={() => set((i + 2) % 3)}
        >
          <Arrow size={20} />
        </button>
        <button
          className="mx-round"
          aria-label="Next scene"
          onClick={() => set((i + 1) % 3)}
        >
          <Arrow size={20} />
        </button>
      </div>
    </section>
  );
}

function Discovery() {
  const sw = useLanguage().lang === "sw";
  const options = [
    [
      "websites",
      "Websites",
      "Tovuti",
      "Try a live website concept.",
      "Jaribu mfano wa tovuti.",
      "/images/projects/proj-websites.jpg",
    ],
    [
      "tools",
      "Creative Tools",
      "Zana za ubunifu",
      "Animate your own headline.",
      "Huisha kichwa cha habari.",
      "",
    ],
    [
      "inspiration",
      "Inspiration",
      "Mawazo",
      "Study type and layout.",
      "Chunguza fonti na mipangilio.",
      "/images/websites/web-architecture.jpg",
    ],
    [
      "work",
      "Our Work",
      "Miradi yetu",
      "See how we build for businesses.",
      "Ona tunavyosaidia biashara.",
      "/images/projects/proj-seating.jpg",
    ],
  ];
  return (
    <section className="mx-wrap mx-space" id="explore">
      <Title
        label={sw ? "Anzia hapa" : "Where to start"}
        text={sw ? "Gundua jukwaa letu." : "Explore the Digital Playground."}
      >
        <p>
          {sw
            ? "Tafuta mfano wa tovuti, jaribu zana au tazama miradi yetu."
            : "Try a website, experiment with motion or see how we’ve solved a business problem."}
        </p>
      </Title>
      <div className="mx-doors">
        {options.map(([href, en, local, desc, extra, src], i) => (
          <Link href={"/" + href} key={href} className="mx-door" data-reveal="">
            <div>
              {src ? (
                <img src={src} alt="" loading="lazy" />
              ) : (
                <span>
                  Aa
                  <Flower />
                </span>
              )}
            </div>
            <section>
              <small>{count(i)}</small>
              <h3>{sw ? local : en}</h3>
              <span>{sw ? extra : desc}</span>
              <ArrowUpRight size={26} />
            </section>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const sw = useLanguage().lang === "sw";
  const [active, set] = useState(0);
  const [open, expand] = useState(0);
  return (
    <section className="mx-wrap mx-space" id="services">
      <Title
        label={sw ? "Huduma za kampuni" : "Agency services"}
        text={
          sw
            ? "Teknolojia kwa biashara yako."
            : "Technology Designed Around Your Business."
        }
      >
        <Action href="/services">
          {sw ? "Huduma zetu zote" : "Explore Our Services"}
        </Action>
      </Title>
      <div className="mx-services">
        <div className="mx-serviceimg">
          <Image
            src={"/images/" + specialties[active][5]}
            key={active}
            alt=""
            fill
            sizes="(max-width:760px) 92vw, 36vw"
          />
        </div>
        <div>
          {specialties.map(([title, local, desc, copy, svc], i) => {
            const href = SERVICES_MEGA[svc].href;
            return (
              <div
                className="mx-service"
                key={title}
                data-active={active === i}
              >
                <h3>
                  <button
                    aria-expanded={open === i}
                    aria-controls={"cap-" + i}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") set(i);
                    }}
                    onFocus={() => set(i)}
                    onClick={() => {
                      set(i);
                      expand(open === i ? -1 : i);
                    }}
                  >
                    <small>{count(i)}</small>
                    {sw ? local : title}
                    <span aria-hidden="true">{open === i ? "−" : "+"}</span>
                  </button>
                </h3>
                <div hidden={open !== i} id={"cap-" + i}>
                  <p>{sw ? copy : desc}</p>
                  <Action href={href}>
                    {sw ? "Soma zaidi" : "Service details"}
                  </Action>
                  {i === 3 && (
                    <Action href={SERVICES_MEGA[3].href}>
                      {sw ? "Masoko ya kidijitali" : "Digital marketing"}
                    </Action>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const sw = useLanguage().lang === "sw";
  const work = [
    [
      "joyvite",
      "JoyVite",
      "joyvite",
      "Event platform",
      "Matukio",
      "Send invitations, follow replies and check in guests at the door.",
      "Tuma mialiko na hakiki wageni wanapofika.",
    ],
    [
      "business-management-system",
      "Business Management System",
      "bms",
      "Retail software",
      "Mfumo wa duka",
      "See what sold and what remains in stock after each sale.",
      "Fuatilia mauzo na bidhaa dukani.",
    ],
    [
      "seating-management-system",
      "Event Seating",
      "seating",
      "Guest management",
      "Usimamizi wa wageni",
      "Assign seats and find a guest’s table on arrival.",
      "Panga viti na tafuta meza ya mgeni.",
    ],
    [
      "magalas-brand-identity-system",
      "MAGALAS Identity",
      "profile",
      "Brand concept",
      "Dhana ya chapa",
      "How a visual identity carries across digital and printed materials.",
      "Muonekano wa chapa kwenye mtandao na machapisho.",
    ],
  ];
  return (
    <section className="mx-space mx-black" id="work">
      <div className="mx-wrap">
        <Title
          label={sw ? "Miradi yetu" : "Selected work"}
          text={
            sw ? "Kutoka wazo hadi bidhaa." : "Ideas Into Digital Experiences."
          }
        >
          <Action href="/work">
            {sw ? "Miradi yote" : "Explore All Projects"}
          </Action>
        </Title>
        <div className="mx-work">
          {work.map(([slug, name, pic, kind, kis, desc, local], i) => (
            <Link
              key={slug}
              href={"/work/" + slug}
              className="mx-case"
              data-reveal=""
            >
              <div>
                <Image
                  src={"/images/projects/proj-" + pic + ".jpg"}
                  fill
                  alt=""
                  sizes="(max-width:760px) 92vw, 50vw"
                />
                <b>
                  {sw ? "Tazama mradi" : "Explore Project"}
                  <ArrowUpRight size={22} />
                </b>
              </div>
              <small>
                {count(i)}　/　{sw ? kis : kind}
              </small>
              <h3>
                {name}
                <ArrowUpRight size={26} />
              </h3>
              <p>{sw ? local : desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inspiration() {
  const sw = useLanguage().lang === "sw";
  return (
    <section id="inspiration" className="mx-space mx-wrap">
      <Title
        label={sw ? "Mkusanyiko" : "Collections"}
        text={sw ? "Mawazo kwa wabunifu." : "A Space for Creative Ideas."}
      >
        <Action href="/inspiration">
          {sw ? "Pata mawazo" : "Explore Inspiration"}
        </Action>
      </Title>
      <div className="mx-wall">
        {[
          [
            "/inspiration#heroes",
            "Hero layouts",
            "Mwanzo wa tovuti",
            "websites/web-hotel",
          ],
          ["/inspiration#type", "Typography", "Fonti", ""],
          [
            "/tools?tool=background",
            "Motion concepts",
            "Miondoko",
            "hero/hero-motion",
          ],
          [
            "/inspiration#ui",
            "Interface design",
            "Muundo wa programu",
            "websites/web-saas",
          ],
        ].map(([href, en, local, src]) => (
          <Link key={href} href={href} data-reveal="">
            {src ? (
              <Image
                fill
                src={"/images/" + src + ".jpg"}
                sizes="(max-width:760px) 80vw, 35vw"
                alt=""
              />
            ) : (
              <strong>Aa</strong>
            )}
            <span>
              {sw ? local : en}
              <ArrowUpRight size={18} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Approach() {
  const sw = useLanguage().lang === "sw";
  const section = useRef<HTMLElement>(null);
  const [active, set] = useState(0);
  useEffect(() => {
    const el = section.current!;
    let frame = 0;
    function paint() {
      frame = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (innerWidth <= 760) {
        const list = el.querySelector("ol")!.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (innerHeight * 0.6 - list.top) / list.height),
        );
        el.style.setProperty("--progress", progress * 100 + "%");
        set(Math.min(5, Math.floor(progress * 6)));
        return;
      }
      const progress = Math.max(
        0,
        Math.min(1, (innerHeight * 0.68 - r.top) / (r.height * 0.74)),
      );
      el.style.setProperty("--progress", progress * 100 + "%");
      set(Math.min(5, Math.floor(progress * 6)));
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);
  return (
    <section id="process" className="mx-wrap mx-space mx-process" ref={section}>
      <Title
        label={sw ? "Utaratibu wetu" : "Our process"}
        text={
          sw ? "Kutoka utafiti hadi uzinduzi." : "From Discovery to Delivery."
        }
      />
      <ol>
        {steps.map(([en, copy, kis, local], i) => (
          <li
            key={en}
            data-now={i === active}
            data-past={i <= active}
            data-reveal=""
          >
            <button
              aria-pressed={active === i}
              onClick={() => {
                set(i);
                section.current?.style.setProperty("--progress", i * 20 + "%");
              }}
            >
              <small>{count(i)}</small>
              {sw ? kis : en}
            </button>
            <p>{sw ? local : copy}</p>
          </li>
        ))}
      </ol>
      <div className="mx-step">
        <b>{count(active)}</b>
        <p>{steps[active][sw ? 3 : 1]}</p>
        <svg viewBox="0 0 180 100" fill="none" aria-hidden="true">
          {Array.from({ length: 13 }, (_, j) => (
            <rect
              key={j}
              x="55"
              y="16"
              width="68"
              height="68"
              stroke="currentColor"
              style={{
                transform:
                  "translateX(" +
                  (j - 6) * 6 +
                  "px) rotate(" +
                  j * (active + 1) * 1.8 +
                  "deg)",
              }}
            />
          ))}
        </svg>
      </div>
    </section>
  );
}
export function ProfileLink() {
  const { lang } = useLanguage();
  if (!SITE_CONFIG.profileUrl) return null;
  return (
    <a href={SITE_CONFIG.profileUrl} download className="ed-link ed-download">
      {lang === "sw" ? "Pakua wasifu wa kampuni" : "Company profile"} (PDF)
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path d="M12 3v13M6 10l6 6 6-6M4 15v6h16v-6" />
      </svg>
    </a>
  );
}
export function Closing() {
  const sw = useLanguage().lang === "sw";
  return (
    <section className="mx-black mx-closeout mx-space">
      <div className="mx-wrap">
        <small className="mx-label">
          {sw ? "Wasiliana nasi" : "Let’s work together"}
        </small>
        <h2 data-reveal="">
          {sw ? "Una wazo la mradi?" : "Have an idea worth building?"}
        </h2>
        <p>
          {sw
            ? "Tuambie ungependa kubadilisha nini katika biashara yako."
            : "Tell us what you want to change for your customers or your team."}
        </p>
        <div className="mx-pair">
          <Link href="/contact?type=project" className="mx-btn">
            {sw ? "Anza mradi" : "Start a Project"}
            <ArrowUpRight size={21} />
          </Link>
          <a
            className="mx-line"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            {sw ? "Ongea nasi" : "Talk to Us"}
            <WhatsAppIcon size={19} />
          </a>
        </div>
        <div className="mx-ghost" aria-hidden="true" />
      </div>
    </section>
  );
}
export default function AgencyHome() {
  const sw = useLanguage().lang === "sw";
  return (
    <div className="mx-home">
      <Cover />
      <Discovery />
      <section id="websites" className="mx-wrap mx-space mx-lined">
        <Title
          label={sw ? "Mifano ya tovuti" : "Website concepts"}
          text={sw ? "Tovuti za kukupa mawazo." : "Websites That Spark Ideas."}
        >
          <Action href="/websites">
            {sw ? "Tovuti zote" : "Explore All Websites"}
          </Action>
        </Title>
        <Explorer />
      </section>
      <section className="mx-black mx-space" id="tools">
        <div className="mx-wrap">
          <Title
            label={sw ? "Zana kwa wabunifu" : "Creative tools"}
            text={
              sw
                ? "Jaribu miondoko na athari."
                : "Motion. Interaction. Experimentation."
            }
          >
            <Action href="/tools">
              {sw ? "Zana zote" : "Explore All Creative Tools"}
            </Action>
          </Title>
          <MotionLab />
        </div>
      </section>
      <Services />
      <Work />
      <Inspiration />
      <Approach />
      <section className="mx-space mx-wrap mx-why">
        <p className="mx-label">{sw ? "Kwa nini MAGALAS" : "Why MAGALAS"}</p>
        <div>
          <h2 data-reveal="">
            {sw
              ? "Teknolojia nzuri hurahisisha kazi."
              : "Good Technology Should Make Things Better."}
          </h2>
          <p>
            {sw
              ? "Tunaanza na watu wanaotumia mfumo. Jambo muhimu kama kutafuta bidhaa, kutoa risiti au kujibu ombi liwe rahisi. Tunajaribu kazi hizo kabla ya uzinduzi na kuendelea kuziboresha."
              : "We start with the people using the product. Can a customer find the right service? Can the team issue a receipt without entering a sale twice? We design for those moments, test them on real devices and keep improving after launch."}
          </p>
          <div className="mx-pair">
            <Action href="/about">{sw ? "Kuhusu sisi" : "Meet MAGALAS"}</Action>
            <ProfileLink />
          </div>
        </div>
      </section>
      <Closing />
    </div>
  );
}
