import { useEffect } from "react";
import { Download, X } from "lucide-react";

interface CurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CV_PDF_URL = "/assets/aistudio/CVV_Henrique_FERREIRA_940721b7.pdf";

export function CurriculumModal({ isOpen, onClose }: CurriculumModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1F22]/45 backdrop-blur-xs p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae de Henrique Ferreira"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[86vh] bg-[#FFFDFC] border border-[#E8D6D1] rounded-2xl shadow-lg flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E8D6D1] bg-[#FCF7F5]">
          <div className="min-w-0">
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#2B1F22] truncate">
              Curriculum Vitae — Henrique Ferreira
            </h2>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={CV_PDF_URL}
              download="CV_Henrique_FERREIRA.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FFFDFC] bg-[#A45D6D] hover:bg-[#8D4B5A] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Télécharger
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'aperçu du CV"
              className="p-2 text-[#6E5A5E] hover:text-[#2B1F22] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#A45D6D]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#F6ECE9]">
          <iframe
            src={CV_PDF_URL}
            title="CV Henrique Ferreira"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
