import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
    href?: string;
    title?: string;
    label?: string;
    tone?: "light" | "dark";
};

/**
 * Standard bottom-of-page contact band. Wording and styling match the CTA
 * band on /methodology. Defaults send visitors to the contact form.
 */
export default function ContactBand({
    href = "/contact#contact-form",
    title = "Ready to Build Your Elite Team?",
    label = "Schedule a consultation",
    tone = "light",
}: Props) {
    if (tone === "dark") {
        return (
            <div className="p-12 rounded-[2rem] bg-navy-900 text-white text-center space-y-6 shadow-2xl">
                <h2 className="text-3xl font-bold">{title}</h2>
                <Link
                    href={href}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-accent px-8 py-4 font-bold text-white transition-colors hover:bg-blue-hover"
                >
                    {label}
                    <ArrowRight className="h-5 w-5" />
                </Link>
            </div>
        );
    }
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="mx-auto max-w-5xl px-6 relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-8">{title}</h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <Link
                        href={href}
                        className="inline-flex items-center gap-3 px-10 py-5 bg-blue-accent text-white font-black text-xl rounded-full hover:bg-blue-hover hover:scale-105 transition-all shadow-xl shadow-blue-accent/20"
                    >
                        {label}
                        <ArrowRight className="h-6 w-6" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
