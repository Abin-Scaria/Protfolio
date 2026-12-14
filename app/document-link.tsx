"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

type Props = {
  title: string;
  file: string;
  href: string;
  children: React.ReactNode;
};

export default function DocumentLink({ title, file, href, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const [requested, setRequested] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <>
      <a className="text-link" href={href} target="_blank" rel="noopener noreferrer"
        aria-haspopup="dialog" aria-label={file === "abin-scaria-resume" ? "View résumé" : "View certificate for " + title}
        onClick={event => {
          // Modified clicks and clients without dialog support keep the public PDF link.
          if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setRequested(true);
          setZoom(false);
          const root = document.documentElement;
          root.style.setProperty("--scrollbar", window.innerWidth - root.clientWidth + "px");
          dialog.current.showModal();
        }}>
        {children}
      </a>
      <dialog className="viewer" ref={dialog} closedby="any" aria-labelledby={heading}
        onClose={() => document.documentElement.style.removeProperty("--scrollbar")}>
        <div className="viewer-heading">
          <strong id={heading}>{title}</strong>
          <button className="close-preview" type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>
            <svg width="20" height="20" aria-hidden="true"><use href="/icons.svg#x" /></svg>
          </button>
        </div>
        {requested && (
          <>
            <div className="viewer-page" data-zoom={zoom}>
              {failed ? <output>Preview unavailable. Open the PDF below.</output> : (
                <div className="viewer-sheet">
                  <Image src={"/documents/previews/" + file + ".png"} alt={title} fill loading="eager"
                    sizes={zoom ? "1450px" : "(max-width: 1000px) 96vw, 1000px"}
                    onError={() => setFailed(true)} />
                </div>
              )}
            </div>
            <div className="viewer-tools">
              {!failed && <button type="button" className="text-link" onClick={() => setZoom(!zoom)}>
                {zoom ? "Fit page" : "Zoom in"}
              </button>}
              <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">Open PDF<span className="sr-only"> in new tab</span></a>
              <a className="text-link" href={href} download>Download</a>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
