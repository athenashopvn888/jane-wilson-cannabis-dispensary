import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import Nav from "../components/Nav";
import { withSocialImage } from "../lib/socialImage";
import { STORE, storeSchema } from "../lib/store";

export const metadata: Metadata = withSocialImage({
  title: "Visit Amesbury Cannabis | Lawrence Ave West, North York",
  description: "Plan a visit to Amesbury Cannabis Dispensary at 1575 Lawrence Ave West, North York. Directions, TTC, parking and daily hours (10 AM to midnight).",
  alternates: { canonical: "/visit" },
  openGraph: { title: "Visit Amesbury Cannabis Dispensary", url: "/visit" }
});

const faqs = [
  {
    question: "What is the exact Amesbury Cannabis address?",
    answer: `Amesbury Cannabis Dispensary is at ${STORE.address}. The shop is at 1575 Lawrence Ave West.`
  },
  {
    question: "Which TTC route serves the shop?",
    answer: "The 52 Lawrence West bus runs along Lawrence Avenue West. Routes and service can change, so check the TTC trip planner before leaving."
  },
  {
    question: "Is parking guaranteed at the store?",
    answer: "There's no dedicated lot, so check the posted signs near the storefront before you park."
  },
  {
    question: "What are today’s opening hours?",
    answer: `${STORE.name} is open ${STORE.hoursLabel}. Looking for one strain? Call ${STORE.phone} first.`
  },
  {
    question: "Do I need identification?",
    answer: "Yes. You must be 19+, and we ID anyone who looks under 25, so bring government-issued photo ID."
  }
];

export default function VisitPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      storeSchema(),
      {
        "@type": "WebPage",
        "@id": `${STORE.origin}/visit#webpage`,
        url: `${STORE.origin}/visit`,
        name: "Visit Amesbury Cannabis Dispensary",
        about: { "@id": `${STORE.origin}/#store` },
        breadcrumb: { "@id": `${STORE.origin}/visit#breadcrumbs` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${STORE.origin}/visit#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: STORE.origin },
          { "@type": "ListItem", position: 2, name: "Visit", item: `${STORE.origin}/visit` }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${STORE.origin}/visit#faq`,
        mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } }))
      }
    ]
  };

  return (
    <main>
      <Nav />
      <section className="visitHero">
        <div className="visitHeroCopy">
          <p className="eyebrow">DIRECTIONS · LAWRENCE AVE WEST</p>
          <h1>How to find Amesbury Cannabis Dispensary</h1>
          <p>Formerly Jane Wilson Cannabis Dispensary.</p>
          <p>We&apos;re at 1575 Lawrence Ave West, in Amesbury, North York. Here&apos;s how to get here by TTC or car.</p>
          <div className="heroActions"><a href={STORE.maps}>Open Google Maps</a><a className="ghost" href={`tel:${STORE.phoneHref}`}>Call {STORE.phone}</a></div>
          <div className="visitHeroFacts"><span><b>{STORE.street}</b>{STORE.locality}</span><span><b>Open daily</b>10:00 AM–midnight</span></div>
        </div>
        <div className="visitVisual">
          <Image src="/brand/side-window-combined.png" fill sizes="(max-width: 1150px) 100vw, 48vw" priority alt="Amesbury green and purple storefront brand artwork" />
          <div className="visitVisualBadge"><span>AMESBURY</span><strong>Lawrence</strong><small>1575 Lawrence Ave West</small></div>
        </div>
      </section>

      <section className="arrivalGrid">
        <article><span>01</span><h2>Address</h2><p><strong>{STORE.street}</strong><br />{STORE.locality}<br />Canada</p><a href={STORE.maps}>Get directions on Google Maps →</a></article>
        <article><span>02</span><h2>By TTC</h2><p>The 52 Lawrence West bus runs along Lawrence Avenue West. Check live service on the TTC site before you leave.</p></article>
        <article><span>03</span><h2>Find the door</h2><p>Look for our purple-and-green window art at 1575 Lawrence Ave West.</p><a href={`tel:${STORE.phoneHref}`}>Can&apos;t find us? Give us a call →</a></article>
        <article><span>04</span><h2>Hours</h2><p><strong>{STORE.hoursLabel}.</strong> Coming for one strain? Call first and we&apos;ll check.</p><a href={`tel:${STORE.phoneHref}`}>{STORE.phone} →</a></article>
      </section>

      <section className="parkingNote">
        <div><p className="eyebrow">ARRIVING BY CAR</p><h2>Driving in</h2></div>
        <p>We don&apos;t have a dedicated lot, so check the posted signs near the storefront before you park.</p>
      </section>

      <section className="corridorBand"><div><p className="eyebrow">JANE–WILSON · DOWNSVIEW</p><h2>More about the shop</h2><p>Read about the neighbourhood, our five flower tiers and what to expect when you come in.</p><Link href="/weed-dispensary-jane-street">Open the Jane Street store guide →</Link></div><Image src="/brand/front-right-papers.png" width={1000} height={1000} alt="Amesbury purple rolling papers storefront artwork" /></section>

      <section className="faq"><p className="eyebrow">VISIT FAQ</p><h2>Before you head over</h2>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
      <Footer />
      <JsonLd data={schema} />
    </main>
  );
}
