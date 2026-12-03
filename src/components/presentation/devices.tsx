import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Notebook em CSS puro: tela com moldura escura e base. Sem sombras. */
export function Laptop({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-5xl", className)}>
      <div className="rounded-t-[1.25rem] border-[10px] border-b-[14px] border-[#1d1d1f] bg-[#1d1d1f] sm:border-[14px] sm:border-b-[20px]">
        <div className="overflow-hidden rounded-[4px] bg-white">{children}</div>
      </div>
      <div className="relative mx-[-4%] h-3 rounded-b-xl bg-[#c9c9cc] sm:h-4">
        <div className="absolute left-1/2 top-0 h-1.5 w-24 -translate-x-1/2 rounded-b-md bg-[#a9a9ad]" />
      </div>
    </div>
  );
}

/** Notebook mais realista (estilo MacBook) para a capa: moldura preta, câmera e base prateada. */
export function MacBook({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <div className="relative rounded-t-[1.4rem] bg-[#0d0d0f] p-[1.6%] pb-[3.2%] ring-1 ring-white/10">
        <span className="absolute left-1/2 top-[0.6%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#2a2a2e]" aria-hidden="true" />
        <div className="overflow-hidden rounded-[3px] bg-white">{children}</div>
        <span className="absolute bottom-[0.7%] left-1/2 -translate-x-1/2 text-[0.55rem] tracking-wide text-white/40 sm:text-[0.65rem]">
          MacBook Pro
        </span>
      </div>
      <div
        className="relative mx-[-7%] h-[1.1rem] rounded-b-[1.2rem] sm:h-[1.4rem]"
        style={{ background: "linear-gradient(180deg, #e9e9ec 0%, #b9b9be 45%, #8d8d93 100%)" }}
      >
        <span className="absolute left-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-lg bg-[#9c9ca1]" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Celular em CSS puro. */
export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("w-full max-w-[260px] rounded-[2.4rem] border-[9px] border-[#1d1d1f] bg-[#1d1d1f]", className)}>
      <div className="relative overflow-hidden rounded-[1.8rem] bg-white">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#1d1d1f]" />
        {children}
      </div>
    </div>
  );
}

/** Janela de navegador simples. */
export function Browser({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-black/10 bg-white", className)}>
      <div className="flex h-7 items-center gap-1.5 border-b border-black/10 bg-[#f3f3f1] px-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      {children}
    </div>
  );
}
