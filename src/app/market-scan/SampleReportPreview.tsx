"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";
import {
    SAMPLE_REPORT_DISCLAIMER,
    SAMPLE_REPORTS,
    fireSampleReportOpened,
    type MarketScanTrack,
} from "@/lib/market-scan";

type SampleReportPreviewProps = {
    track: MarketScanTrack;
};

export default function SampleReportPreview({ track }: SampleReportPreviewProps) {
    const [open, setOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const labelId = useId();
    const sample = SAMPLE_REPORTS[track];

    useEffect(() => {
        setMounted(true);
    }, []);

    const close = useCallback(() => {
        setOpen(false);
    }, []);

    const openViewer = useCallback(() => {
        setOpen(true);
        fireSampleReportOpened(track);
    }, [track]);

    useEffect(() => {
        if (!open) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const focusTimer = window.setTimeout(() => {
            closeRef.current?.focus();
        }, 0);

        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                e.preventDefault();
                close();
                return;
            }
            if (e.key !== "Tab" || !dialogRef.current) return;

            const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", onKey);
        return () => {
            window.clearTimeout(focusTimer);
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
            triggerRef.current?.focus();
        };
    }, [open, close]);

    const viewer =
        open && mounted
            ? createPortal(
                  <div
                      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
                      onClick={close}
                  >
                      <div
                          ref={dialogRef}
                          role="dialog"
                          aria-modal="true"
                          aria-labelledby={labelId}
                          className="relative flex max-h-[100dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl"
                          onClick={(e) => e.stopPropagation()}
                      >
                          <div className="sticky top-0 z-10 flex shrink-0 items-center justify-between gap-3 border-b border-grey-100 bg-white px-4 py-3">
                              <div className="min-w-0">
                                  <p id={labelId} className="truncate text-sm font-bold text-navy-900">
                                      {sample.dialogTitle}
                                  </p>
                                  <p className="truncate text-xs text-grey-600">
                                      {sample.company}, 2 pages
                                  </p>
                              </div>
                              <div className="flex shrink-0 items-center gap-2">
                                  <a
                                      href={sample.pdfSrc}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      download
                                      className="inline-flex items-center gap-1.5 rounded-full border border-grey-300 px-3 py-1.5 text-sm font-semibold text-navy-900 transition hover:border-blue-accent hover:text-blue-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent"
                                  >
                                      <Download className="h-4 w-4" aria-hidden="true" />
                                      PDF
                                  </a>
                                  <button
                                      ref={closeRef}
                                      type="button"
                                      onClick={close}
                                      className="inline-flex items-center gap-1.5 rounded-full border border-grey-300 px-3 py-1.5 text-sm font-semibold text-navy-900 transition hover:border-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent"
                                  >
                                      <X className="h-4 w-4" aria-hidden="true" />
                                      Close
                                  </button>
                              </div>
                          </div>

                          <div
                              className="min-h-0 flex-1 overflow-auto overscroll-contain bg-grey-50 p-3 sm:p-5"
                              style={{ touchAction: "pan-x pan-y pinch-zoom" }}
                          >
                              <p className="mx-auto mb-3 max-w-2xl text-sm text-grey-600 leading-relaxed">
                                  {SAMPLE_REPORT_DISCLAIMER}
                              </p>
                              <p className="mb-3 text-xs text-grey-600 sm:hidden">
                                  Pinch to zoom, or open the PDF for a larger view.
                              </p>
                              <div className="mx-auto flex max-w-2xl flex-col gap-4">
                                  <Image
                                      src={sample.page1Src}
                                      alt={sample.page1Alt}
                                      width={sample.pageWidth}
                                      height={sample.pageHeight}
                                      className="h-auto w-full rounded-md border border-grey-200 bg-white shadow-sm"
                                      sizes="(max-width: 768px) 100vw, 672px"
                                      priority
                                  />
                                  <Image
                                      src={sample.page2Src}
                                      alt={sample.page2Alt}
                                      width={sample.pageWidth}
                                      height={sample.pageHeight}
                                      className="h-auto w-full rounded-md border border-grey-200 bg-white shadow-sm"
                                      sizes="(max-width: 768px) 100vw, 672px"
                                  />
                              </div>
                              <p className="mx-auto mt-4 max-w-2xl pb-2 text-center text-xs text-grey-600">
                                  Prefer a downloadable copy?{" "}
                                  <a
                                      href={sample.pdfSrc}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      download
                                      className="font-semibold text-blue-accent hover:underline"
                                  >
                                      Open the PDF
                                  </a>
                                  .
                              </p>
                          </div>
                      </div>
                  </div>,
                  document.body
              )
            : null;

    return (
        <>
            <div className="mt-8 border-t border-grey-200 pt-6">
                <p className="text-sm font-semibold text-navy-900">See a sample report</p>
                <p className="mt-1 text-xs text-grey-600 leading-relaxed">
                    Example for {sample.company} ({sample.role}). Fictional company, illustrative details.
                </p>
                <div className="mt-3 flex items-start gap-3">
                    <button
                        ref={triggerRef}
                        type="button"
                        onClick={openViewer}
                        aria-haspopup="dialog"
                        aria-expanded={open}
                        className="inline-flex w-[7.5rem] shrink-0 flex-col overflow-hidden rounded-lg border border-grey-200 bg-white text-left shadow-sm transition hover:border-blue-accent hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent focus-visible:ring-offset-2"
                    >
                        <Image
                            src={sample.thumbSrc}
                            alt={sample.thumbAlt}
                            width={sample.thumbWidth}
                            height={sample.thumbHeight}
                            className="h-auto w-full"
                            sizes="120px"
                        />
                        <span className="block bg-white px-2 py-1.5 text-[11px] font-semibold leading-tight text-blue-accent">
                            View full sample
                        </span>
                    </button>
                    <p className="min-w-0 pt-1 text-xs text-grey-600 leading-relaxed">
                        {SAMPLE_REPORT_DISCLAIMER}
                    </p>
                </div>
            </div>
            {viewer}
        </>
    );
}
