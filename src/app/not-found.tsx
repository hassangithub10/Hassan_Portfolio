import Link from "next/link";

export default function NotFound() {
    return (
        <div className="terminal-root">
            <main className="tp-notfound">
                <section className="tp-notfound-card" aria-labelledby="notfound-heading">
                    <p className="tp-label" aria-hidden="true">
                        <span>{"//"}</span> ERROR_404
                    </p>
                    <p className="tp-notfound-code" aria-hidden="true">
                        404
                    </p>
                    <h1 id="notfound-heading">Page not found</h1>
                    <p>
                        The link may be outdated, or you may be looking to start a web design, Next.js, or technical
                        SEO project.
                    </p>
                    <div className="tp-actions" style={{ marginTop: 24 }}>
                        <Link href="/" className="tp-button tp-button--primary">
                            [ BACK TO HOME ]
                        </Link>
                        <Link href="/#contact" className="tp-button">
                            [ REQUEST A QUOTE ]
                        </Link>
                    </div>
                </section>
            </main>
        </div>
    );
}
