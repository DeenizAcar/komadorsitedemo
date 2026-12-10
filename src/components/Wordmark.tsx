/** Metin tabanlı logo muadili — resmi logonun kopyası değildir. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline font-display text-[1.45rem] font-extrabold leading-none tracking-[-0.045em] text-ink ${className}`}>
      komador
      <span aria-hidden className="ml-[3px] inline-block h-[0.32em] w-[0.32em] translate-y-[-0.02em] bg-accent" />
    </span>
  );
}
