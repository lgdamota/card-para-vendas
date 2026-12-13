import Image from "next/image";

type HeroProps = {
  backgroundImage: string;
  logo: string;
  dealerName: string;
  slogan: string;
};

export function Hero({ backgroundImage, logo, dealerName, slogan }: HeroProps) {
  return (
    <header className="relative min-h-[max(17.5rem,35svh)] overflow-hidden rounded-b-[clamp(1.75rem,4vw,3.25rem)] bg-[#050D08] sm:min-h-[clamp(22rem,42vw,29rem)]">
      <Image
        src={backgroundImage}
        alt="Motocicleta em destaque na concessionária"
        fill
        preload
        quality={100}
        sizes="(max-width: 639px) 100vw, (max-width: 767px) 92vw, (max-width: 1023px) 48rem, (max-width: 1279px) 54rem, (max-width: 1535px) 58rem, 60rem"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,13,8,0.1)_0%,rgba(5,13,8,0.15)_38%,rgba(5,13,8,0.45)_100%)]" />


      <div className="relative z-10 flex min-h-[max(17.5rem,35svh)] flex-col justify-between px-[var(--app-gutter)] pb-[clamp(3rem,7vw,5.5rem)] pt-[max(clamp(1.25rem,3vw,2.5rem),env(safe-area-inset-top))] sm:min-h-[clamp(22rem,42vw,29rem)]">
        <div className="flex w-full max-w-none items-center justify-start">
          <Image
            src={logo}
            alt={`Logotipo ${dealerName}`}
            width={258}
            height={102}
            quality={90}
            className="h-auto w-[clamp(7.5rem,16vw,12rem)] max-w-full object-contain border border-[#66CC00]/60 shadow-[0_0_15px_rgba(102,204,0,0.25)] bg-black/40 backdrop-blur-md px-3 py-2 rounded-lg"
          />
        </div>

        <div className="max-w-[clamp(17rem,48vw,34rem)]">
          <span className="mb-[clamp(0.625rem,1.5vw,1rem)] block h-1 w-[clamp(2.5rem,5vw,4rem)] rounded-full bg-[#66CC00]" />
          <p className="text-[clamp(1.45rem,3.2vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white drop-shadow-lg">
            {slogan}
          </p>
        </div>
      </div>
    </header>
  );
}
