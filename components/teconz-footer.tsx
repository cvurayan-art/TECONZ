import { TeconzLogo } from "@/components/teconz-logo"

export function TeconzFooter() {
  return (
    <footer className="relative z-10 w-full">
      {/* Subtle TECONZ Footer Row */}
      <div className="border-t border-[#dfe5ec]/90 bg-white/90 px-6 py-5 backdrop-blur-xl sm:px-[6.4%]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <TeconzLogo className="scale-90 origin-center sm:origin-left" />
            <span className="hidden h-4 w-px bg-[#cbd7ea] sm:inline-block" aria-hidden="true" />
            <p className="text-center text-[13px] text-[#414c60]">
              Websites, marketing and AI solutions built to move forward.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-[13px] font-medium text-[#414c60]">
            <span className="text-[#414c60]/75">© 2026 TECONZ</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
