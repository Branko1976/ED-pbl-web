"use client";

import { useState } from "react";

// Steps drawn from the "Matters of the heart" case PDF. For each one there is a
// copy of the PDF in public/case/ with that step's passage highlighted
// (generated from the original PDF; the unhighlighted original is
// public/case/matters-of-the-heart.pdf).
const PDF_STEPS = new Set(["ngozi_a", "ngozi_b", "jack_a", "jack_b", "kostas_a", "kostas_b"]);

export function hasCasePdf(stepKey?: string): boolean {
  return !!stepKey && PDF_STEPS.has(stepKey);
}

export default function PdfButton({ stepKey, className = "" }: { stepKey: string; className?: string }) {
  const [open, setOpen] = useState(false);
  if (!hasCasePdf(stepKey)) return null;
  const url = `/case/matters-of-the-heart_${stepKey}.pdf`;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}
        title="Open the case scenario PDF with this part highlighted">
        📄 Read in case PDF
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)" }}
          onClick={() => setOpen(false)}>
          <div className="w-full max-w-4xl h-[90vh] flex flex-col rounded-lg overflow-hidden" style={{ background: "#fff" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-3 py-2 text-xs text-white shrink-0" style={{ background: "#1f2922" }}>
              <span>Matters of the heart — case scenario (this part is highlighted in yellow)</span>
              <span className="flex gap-3">
                <a href={url} target="_blank" rel="noopener noreferrer" className="underline">Open in new tab</a>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close PDF">✕ Close</button>
              </span>
            </div>
            <iframe src={`${url}#view=FitH`} className="flex-1 w-full" title="Case scenario PDF" />
          </div>
        </div>
      )}
    </>
  );
}
