import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VideoTile from "@/components/VideoTile";
import { LONGEST_HOUR, SKYLARK } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Marketing",
  description:
    "Film work from App Banton Studios. The Longest Hour is out now; more is in production.",
  path: "/marketing",
});

export default function MarketingPage() {
  return (
    <div className="sw">
      <Header current="marketing" />
      <main>
        <section className="sw-head wrap">
          <p className="eyebrow">App Banton Studios</p>
          <h1>Marketing</h1>
        </section>

        <section className="wrap">
          <article className="sw-proj sw-lead">
            <VideoTile
              videoId={LONGEST_HOUR.id}
              youtubeUrl={LONGEST_HOUR.url}
              title={LONGEST_HOUR.title}
              poster={SKYLARK.filmPoster}
              posterAlt="Still from The Longest Hour"
              location="marketing"
              wide
            />
            <div className="sw-slate">
              <p className="sw-nm">{LONGEST_HOUR.title}</p>
              <p className="sw-cat">Film · Skylark Villa</p>
              <h2 className="sw-hd">
                A film for a private villa on Trinidad&apos;s northern coast
              </h2>
              <a
                className="sw-visit"
                href={LONGEST_HOUR.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch on YouTube <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <div className="mk-grid">
            <article className="sw-proj">
              <VideoTile
                videoId="hdKmVa0MZkc"
                youtubeUrl="https://youtu.be/hdKmVa0MZkc"
                title="The Road Never Stops"
                poster="/film-in-production.jpg"
                posterAlt="A crowd at night, lit through haze"
                location="marketing"
                wide
              />
              <div className="sw-slate">
                <p className="sw-nm">The Road Never Stops</p>
                <p className="sw-cat">Film · Spec Ad</p>
                <h2 className="sw-hd">J&apos;ouvert. Loud. Filthy. Alive.</h2>
                <a
                  className="sw-visit"
                  href="https://youtu.be/hdKmVa0MZkc"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch on YouTube <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            <article className="sw-proj">
              <figure className="mk-cap">
                <Image
                  src="/quietly-there.jpg"
                  alt="A man opening the door to a dim room numbered 61"
                  fill
                  sizes="(max-width: 1000px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </figure>
              <div className="sw-slate">
                <p className="sw-nm">Quietly There</p>
                <p className="sw-cat">Film · Spec Ad</p>
                <h2 className="sw-hd">In post production</h2>
                <p className="sw-txt">Release date: February 25th 2027</p>
              </div>
            </article>

            <article className="sw-proj">
              <figure className="mk-cap mk-teaser" aria-hidden="true" />
              <div className="sw-slate">
                <p className="sw-nm">Today</p>
                <p className="sw-cat">Film · Spec Ad</p>
                <h2 className="sw-hd">Coming soon</h2>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
