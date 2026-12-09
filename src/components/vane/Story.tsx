import { Eyebrow, Reveal, RevealText } from "./Reveal";
import { STORY } from "./content";

export default function Story() {
    return (
        <section
            id="story"
            data-scene="promise"
            data-merge-section=""
            className="section relative w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28 xl:px-12"
        >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="min-w-0 lg:col-span-6 lg:sticky lg:top-28 lg:self-start">
                    <Eyebrow>{STORY.eyebrow}</Eyebrow>
                    <RevealText as="h2" text={STORY.heading} className="h-story" />
                    <Reveal as="p" y={16} duration={520} className="lead story-body">
                        {STORY.body}
                    </Reveal>
                </div>
                <div className="min-w-0 pt-2 lg:col-span-6">
                    <ul className="principles">
                        {STORY.principles.map((p, i) => (
                            <Reveal as="li" key={p.title} y={32} duration={560} delay={i * 90} className="principle">
                                <span className="principle-n">{String(i + 1).padStart(2, "0")}</span>
                                <div>
                                    <h3 className="principle-t">{p.title}</h3>
                                    <p className="principle-p">{p.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
