import Image from "next/image";

export default function BrowserFrame({
  src,
  alt,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl bg-[#232326] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.6)] ring-1 ring-white/15 ${className}`}
    >
      <div className="flex h-7 items-center gap-1.5 px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
      </div>
      <div className="overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={900}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
