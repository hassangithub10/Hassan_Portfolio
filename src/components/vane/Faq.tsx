"use client";

import { useState } from "react";
import { Eyebrow, RevealText } from "./Reveal";
import { FAQ_SECTION } from "./content";

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section
            id="faq"
            data-scene="faq"
            data-merge-section=""
            className="section relative w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28 xl:px-12"
        >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="min-w-0 lg:col-span-5">
                    <Eyebrow>{FAQ_SECTION.eyebrow}</Eyebrow>
                    <RevealText as="h2" text={FAQ_SECTION.heading} className="h-story" />
                </div>

                <div className="min-w-0 lg:col-span-7">
                    <ul className="faq-list">
                        {FAQ_SECTION.items.map((item, i) => {
                            const isOpen = openIndex === i;
                            const panelId = `faq-panel-${i}`;
                            return (
                                <li key={item.q} className="faq-item">
                                    <button
                                        type="button"
                                        className="faq-trigger"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(isOpen ? null : i)}
                                    >
                                        <span className="faq-q">{item.q}</span>
                                        <span className="faq-icon" aria-hidden="true">
                                            {isOpen ? "−" : "+"}
                                        </span>
                                    </button>
                                    {isOpen && (
                                        <div id={panelId} className="faq-panel">
                                            <p className="faq-a">{item.a}</p>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}
