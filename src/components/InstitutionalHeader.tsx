interface InstitutionalHeaderProps {
  onResetOverview: () => void;
}

export function InstitutionalHeader({ onResetOverview }: InstitutionalHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 h-12 md:h-14 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-[#E5E5E5] px-4 md:px-7 flex items-center justify-between gap-4 md:gap-8">
      {/* Zone 1: Institutional Mark */}
      <button
        type="button"
        onClick={onResetOverview}
        className="font-display font-bold text-xs sm:text-sm tracking-[0.14em] uppercase text-[#111827] hover:text-[#0D2C54] transition-colors whitespace-nowrap shrink-0 min-h-[44px] flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D2C54]"
        title="Volver a Vista General"
      >
        UCR / EAQ
      </button>

      {/* Zone 2: Studio & Location Title */}
      <h1 className="font-display font-bold text-[11px] sm:text-xs md:text-sm tracking-[0.12em] uppercase text-[#111827] text-center truncate">
        TALLER DE DISEÑO IX — MONTES DE OCA
      </h1>

      {/* Zone 3: Studio Signature */}
      <div className="flex items-center shrink-0 h-8 md:h-9">
        <img
          src="/assets/aistudio/LOGO_DE_ARQUISTUDIO_1bde27bd.png"
          alt="Arquistudio"
          referrerPolicy="no-referrer"
          className="h-7 sm:h-8 md:h-9 w-auto object-contain -translate-y-[3px] select-none"
        />
      </div>
    </header>
  );
}
