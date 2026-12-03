import { cn } from "@/lib/utils";

/**
 * Símbolo: o "B" maiúsculo da Bricolage Grotesque (peso 500) com o ponto.
 * Regra da marca: sempre uma só cor (currentColor) — preto em fundo claro, branco em fundo escuro.
 * Tamanho mínimo: 24 px.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 701 660" fill="currentColor" aria-hidden="true" className={cn("h-8 w-auto overflow-visible", className)}>
      <path
        fillRule="evenodd"
        d="M0 660L0 0L252 0Q310 0 356 10Q402 20 435 41Q468 62 485.5 95Q503 128 503 174Q503 212 487.5 241Q472 270 439 288.5Q406 307 352 315L352 328Q445 335 487.5 376.5Q530 418 530 486Q530 543 502.5 581.5Q475 620 419 640Q363 660 276 660ZM104 569L282 569Q353 569 388 545.5Q423 522 423 473Q423 417 376 389Q329 361 235 361L104 361ZM104 285L216 285Q307 285 351.5 260.5Q396 236 396 186Q396 137 357 113.5Q318 90 240 90L104 90Z"
      />
      <circle cx="640" cy="63" r="61" />
    </svg>
  );
}

/** Logo completo: símbolo + nome + descritor. Tamanho mínimo: 160 px de largura. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="h-9" />
      <span className="leading-tight">
        <span className="block font-display text-lg font-medium">Bianca Teixeira</span>
        <span className="block text-xs tracking-[0.18em]">Web Designer</span>
      </span>
    </span>
  );
}
