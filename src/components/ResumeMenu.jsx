import { useEffect, useRef, useState } from "react";
import { resumes } from "../data/resumes.js";

function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event) {
      if (!menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="resume-menu"
        className="inline-flex items-center gap-2 rounded-full bg-lime px-[22px] py-3.5 font-semibold text-ink"
      >
        Download resume
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={
            open ? "rotate-180 transition-transform" : "transition-transform"
          }
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          id="resume-menu"
          className="absolute top-full left-0 z-10 mt-2 w-72 rounded-xl border border-edge bg-panel p-2"
        >
          {resumes.map((resume) => (
            <li key={resume.file}>
              <a
                href={resume.file}
                download={resume.saveAs}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-4 rounded-lg px-4 py-3 hover:bg-ink hover:text-lime"
              >
                <span>
                  <span className="block font-semibold">{resume.title}</span>
                  <span className="block text-sm text-muted">
                    {resume.note}
                  </span>
                </span>
                <span aria-hidden="true">↓</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ResumeMenu;
