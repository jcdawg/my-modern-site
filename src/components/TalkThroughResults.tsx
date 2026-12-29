import Link from "next/link";

/** Secondary contact button shown beside the "email me my results" box on tool results. */
export default function TalkThroughResults() {
    return (
        <Link
            href="/contact?topic=sales#contact-form"
            className="inline-flex h-11 items-center justify-center rounded-full border border-navy-900 px-5 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
        >
            Talk through your results
        </Link>
    );
}
