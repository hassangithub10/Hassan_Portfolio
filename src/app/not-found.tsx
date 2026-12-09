import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-[#fff8f0] text-[#1e1e24] px-6 py-20">
            <div className="max-w-xl text-center">
                <p className="eyebrow justify-center">
                    <span className="eyebrow-dot" aria-hidden="true" />
                    404 — Page Not Found
                </p>
                <h1 className="mt-4 font-[var(--vd)] text-[clamp(4.5rem,14vw,10rem)] leading-[0.88] uppercase text-[#92140c]">
                    404
                </h1>
                <h2 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-[#1e1e24]">
                    This page doesn&apos;t exist.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#69656a]">
                    The link may be outdated, or you may be looking to start a web design or development project.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <Link href="/" className="btn-accent">
                        Back to home
                    </Link>
                    <Link href="/#contact" className="btn-ghost-vane">
                        Request a quote
                    </Link>
                </div>
            </div>
        </main>
    );
}
