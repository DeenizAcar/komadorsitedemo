/**
 * Kapak görseli. Statik export kısıtı nedeniyle next/image yerine düz <img>.
 * - Sabit en-boy oranı (ratio sınıfı) → yerleşim kaymaz
 * - object-fit: cover + focal (object-position) → yüz/başlık kesilmez
 * - shade → başlık için alttan koyu gradyan
 */
export default function Cover({
  src,
  alt,
  focal = "50% 35%",
  ratio = "aspect-[16/10]",
  shade = false,
  eager = false,
  className = "",
  children,
}: {
  src: string;
  alt: string;
  focal?: string;
  ratio?: string;
  shade?: boolean;
  eager?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`cover ${shade ? "cover-shade" : ""} ${ratio} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        style={{ objectPosition: focal }}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchPriority: "high" as const } : {})}
      />
      {children}
    </div>
  );
}
