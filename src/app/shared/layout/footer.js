    import Link from "next/link";

    import { footerLinks } from "../routes/footer-links";



    export default function Footer() {
    return (
            <footer className="w-full bg-[#141414] text-white">
                <main className="mx-auto max-w-6xl px-6 py-10 lg:px-20">
                    <section className="grid grid-cols-2 gap-12 sm:grid-cols-2 lg:grid-cols-5">
                        {footerLinks.map((group) => (
                            <div key={group.title}>
                                <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-white">
                                    {group.title}
                                </h2>
                                <div className="flex flex-col gap-3">
                                    {group.items.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className="text-sm text-[#717171] transition-colors hover:text-white"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </section>

                    <hr className="my-8 border-t border-[#262626]" />

                <section className="flex flex-col lg:flex-row items-center justify-between gap-3 text-sm text-zinc-400">
                
                  <div className="flex flex-wrap gap-4">
                    <Link href="/terms" className="transition-colors hover:text-white">
                      Terms and Conditions
                    </Link>
                    <Link href="/privacy" className="transition-colors hover:text-white">
                      Privacy Policy
                    </Link>
                  </div>
                
                  <div>
                    icons made by
                  </div>
                
                  <p>&copy; {new Date().getFullYear()} My Blog. All rights reserved.</p>
                
                </section>
                </main>
        </footer>
    );
    }