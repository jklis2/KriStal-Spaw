import Image from "next/image";

/** The gate from the company logo, enlarged so that it stays legible at header size. */
export default function LogoMark() {
  return (
    <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-profile bg-black dark:mix-blend-screen">
      <Image
        src="/logo.svg"
        alt=""
        width={220}
        height={220}
        className="absolute left-[-88px] top-[-67px] max-w-none"
      />
    </span>
  );
}
