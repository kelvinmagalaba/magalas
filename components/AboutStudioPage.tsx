"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { Approach, Closing, ProfileLink } from "./AgencyHome";
import { ArrowUpRight } from "./ui";

const focus = [
  ["Vision", "We want businesses of every size to use technology with confidence, wherever they operate.", "Dira", "Biashara za kila ukubwa zitumie teknolojia kwa kujiamini popote zinapofanya kazi."],
  ["Mission", "We design websites, business systems and brand identities around how our clients serve their customers.", "Dhamira", "Tunabuni tovuti, mifumo na utambulisho wa chapa kulingana na namna biashara zinavyowahudumia wateja."],
  ["Purpose", "We help teams spend less time on routine administration and more time serving people.", "Lengo", "Tunarahisisha kazi zinazojirudia ili timu zipate muda zaidi wa kuhudumia wateja."],
  ["Brand promise", "We explain what we recommend, why it fits your business and what it takes to maintain.", "Ahadi yetu", "Tunaeleza tunachopendekeza, faida yake kwa biashara yako na jinsi ya kukitunza."],
];

const reasons = [
  ["Business first", "We agree on what needs to change before recommending a tool.", "Biashara kwanza", "Tunakubaliana kuhusu mabadiliko unayohitaji kabla ya kupendekeza mfumo."],
  ["Purposeful design", "We make the most important action easy to find, from a booking link to a sales report.", "Ubunifu wenye kusudi", "Tunafanya iwe rahisi kupata huduma au taarifa unayohitaji."],
  ["Practical technology", "We take your equipment, budget and staff training needs into account.", "Teknolojia inayofaa", "Tunazingatia vifaa, bajeti na mafunzo ya timu yako."],
  ["Quality checks", "We test the main tasks on the devices your team uses.", "Ubora", "Tunajaribu mfumo kwa vifaa ambavyo timu yako hutumia."],
  ["Clear communication", "You know what we are working on, what needs your input and what comes next.", "Mawasiliano", "Tunakujulisha maendeleo ya kazi na hatua zinazofuata."],
  ["Ongoing improvement", "We review feedback after launch to decide which changes will help most.", "Maboresho", "Baada ya uzinduzi tunasikiliza watumiaji ili kuelewa tunapopaswa kuboresha."],
];

export default function AboutStudioPage() {
  const [why, setWhy] = useState(false);
  const sw = useLanguage().lang === "sw";
  return (
    <div className="editorial">
      <section className="container ed-about ed-space">
        <div>
          <p className="ed-label">{sw ? "Kuhusu MAGALAS" : "About MAGALAS"}</p>
          <h1>{sw ? "Biashara yako ndiyo msingi." : "Built around business needs."}</h1>
          <p>{sw ? "Tuko Tanzania na tunafanya kazi na biashara za ndani na nje ya nchi. Tunaanza kwa kusikiliza timu yako na kuelewa changamoto za wateja." : "MAGALAS is a digital solutions agency in Tanzania. We work with business owners and teams locally and internationally, starting with the tasks their customers and staff need to complete."}</p>
          <div className="ed-actions"><ProfileLink/><Link href="/industries" className="ed-link">{sw ? "Sekta" : "Who we work with"}<ArrowUpRight size={20}/></Link></div>
        </div>
        <div className="ed-photo"><Image src="/images/websites/web-fintech.jpg" alt={sw ? "Mazungumzo ofisini" : "A consultation at a desk"} fill preload sizes="(max-width: 760px) 95vw, 42vw"/></div>
      </section>
      <section className="section--dark">
        <div className="container ed-beliefs ed-space">
          <h2>{sw ? "Misingi yetu." : "What guides us."}</h2>
          <div className="ed-actions">
            <button type="button" aria-pressed={!why} onClick={() => setWhy(false)}>{sw ? "Malengo yetu" : "Our purpose"}</button>
            <button type="button" aria-pressed={why} onClick={() => setWhy(true)}>{sw ? "Kwa nini MAGALAS?" : "Why MAGALAS"}</button>
          </div>
          {(why ? reasons : focus).map(([h,d,hs,ds])=><div key={h} data-reveal=""><h3>{sw ? hs : h}</h3><p>{sw ? ds : d}</p></div>)}
        </div>
      </section>
      <Approach/>
      <Closing/>
    </div>
  );
}
