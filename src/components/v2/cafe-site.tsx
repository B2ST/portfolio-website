import { Clock, MapPin, Phone } from "lucide-react";

// A made-up local café, used to show what a finished site looks like.
function Scene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 160"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6E7D3" />
          <stop offset="1" stopColor="#E6F0EF" />
        </linearGradient>
      </defs>
      <rect width="400" height="160" fill="url(#sky)" />
      <circle cx="300" cy="62" r="26" fill="#E9B872" />
      <path d="M0 108 C 70 96, 130 120, 210 104 S 340 92, 400 108 V160 H0Z" fill="#9CC3BE" />
      <path d="M0 126 C 90 114, 160 140, 250 124 S 360 118, 400 128 V160 H0Z" fill="#3E7F8E" />
      <path d="M0 144 C 100 136, 200 156, 400 142 V160 H0Z" fill="#EADCC6" />
    </svg>
  );
}

export function CafeDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#FFFDF9] text-[#2A1E17]">
      <div className="flex items-center justify-between px-[4%] py-[2.2%] text-[clamp(7px,1.1vw,12px)]">
        <span className="font-semibold tracking-tight">Salt &amp; Crumb</span>
        <span className="flex gap-[1.2em] opacity-70">
          <span>Menu</span>
          <span>Catering</span>
          <span>Find us</span>
        </span>
      </div>
      <div className="relative mx-[4%] flex-1 overflow-hidden rounded-[0.6em] text-[clamp(7px,1.1vw,12px)]">
        <Scene className="absolute inset-0 h-full w-full" />
        <div className="relative px-[5%] pt-[6%]">
          <p className="max-w-[55%] text-[2.3em] font-semibold leading-[1.05] tracking-tight">
            Coffee and breakfast by the beach.
          </p>
          <div className="mt-[1.4em] flex gap-[0.6em]">
            <span className="rounded-full bg-[#2A1E17] px-[1.2em] py-[0.6em] text-white">
              Book a table
            </span>
            <span className="rounded-full bg-white/80 px-[1.2em] py-[0.6em]">
              See the menu
            </span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[2%] px-[4%] py-[2.5%] text-[clamp(6px,0.95vw,11px)] opacity-80">
        <span className="flex items-center gap-[0.5em]">
          <Clock className="h-[1.2em] w-[1.2em]" /> Open 6am to 2pm
        </span>
        <span className="flex items-center gap-[0.5em]">
          <MapPin className="h-[1.2em] w-[1.2em]" /> Burleigh Heads
        </span>
        <span className="flex items-center gap-[0.5em]">
          <Phone className="h-[1.2em] w-[1.2em]" /> Call us
        </span>
      </div>
    </div>
  );
}

export function CafePhone() {
  return (
    <div className="flex h-full flex-col bg-[#FFFDF9] text-[#2A1E17]">
      <div className="flex items-center justify-between px-[8%] pb-[4%] pt-[16%] text-[clamp(7px,0.9vw,11px)]">
        <span className="font-semibold">Salt &amp; Crumb</span>
        <span className="flex flex-col gap-[3px]">
          <span className="h-[1.5px] w-[12px] bg-current" />
          <span className="h-[1.5px] w-[12px] bg-current" />
        </span>
      </div>
      <div className="relative mx-[6%] h-[38%] overflow-hidden rounded-[10px]">
        <Scene className="absolute inset-0 h-full w-full" />
      </div>
      <div className="px-[8%] pt-[7%] text-[clamp(7px,0.9vw,11px)]">
        <p className="text-[1.6em] font-semibold leading-[1.1] tracking-tight">
          Coffee and breakfast by the beach.
        </p>
        <span className="mt-[8%] block rounded-full bg-[#2A1E17] py-[0.8em] text-center text-white">
          Book a table
        </span>
        <span className="mt-[4%] block rounded-full bg-[#F3ECE2] py-[0.8em] text-center">
          Call us
        </span>
      </div>
    </div>
  );
}
