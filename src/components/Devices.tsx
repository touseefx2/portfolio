import Image from "next/image";
import type { Project } from "@/data/profile";

/** Stylised app UI shown until real screenshots are added. */
function PlaceholderScreen({ p }: { p: Project }) {
  const [a, b] = p.colors;
  return (
    <div
      className="flex h-full w-full flex-col gap-3 p-4 pt-9"
      style={{ background: `linear-gradient(160deg, ${b} 0%, ${a} 70%)` }}
    >
      <div className="flex items-center justify-between">
        <div className="h-2 w-14 rounded-full bg-white/40" />
        <div className="size-6 rounded-full bg-white/30" />
      </div>
      <div className="mt-2 text-[15px] font-semibold leading-tight text-white">{p.name}</div>
      <div className="h-1.5 w-24 rounded-full bg-white/30" />
      <div className="mt-2 h-24 rounded-2xl bg-white/15 backdrop-blur" />
      <div className="grid grid-cols-2 gap-2">
        <div className="h-16 rounded-xl bg-white/15" />
        <div className="h-16 rounded-xl bg-white/10" />
      </div>
      <div className="space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-xl bg-black/15 p-2">
            <div className="size-7 rounded-lg bg-white/25" />
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-3/4 rounded-full bg-white/40" />
              <div className="h-1.5 w-1/2 rounded-full bg-white/20" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex justify-around rounded-2xl bg-black/25 py-2.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`size-4 rounded-md ${i === 0 ? "bg-white/80" : "bg-white/25"}`} />
        ))}
      </div>
    </div>
  );
}

export function Phone({ p, shot, className = "" }: { p: Project; shot?: string; className?: string }) {
  return (
    <div
      className={`relative aspect-[9/19] w-full rounded-[2.2rem] border border-white/15 bg-[#050505] p-[6px] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.8rem]">
        {shot ? (
          <Image src={shot} alt={`${p.name} screenshot`} fill sizes="240px" className="object-cover object-top" />
        ) : (
          <PlaceholderScreen p={p} />
        )}
        {/* Real screenshots already include their own notch / status bar */}
        {!shot && <div className="absolute left-1/2 top-2 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-black" />}
      </div>
    </div>
  );
}

export function Browser({ p, shot }: { p: Project; shot?: string }) {
  const [a, b] = p.colors;
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/15 bg-[#0b0b0b] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 h-4 flex-1 rounded bg-white/5" />
      </div>
      <div className="relative aspect-[16/10]">
        {shot ? (
          <Image src={shot} alt={`${p.name} screenshot`} fill sizes="600px" className="object-cover" />
        ) : (
          <div className="flex h-full" style={{ background: `linear-gradient(140deg, ${a}, #0b0b0b)` }}>
            <div className="w-1/5 space-y-2 border-r border-white/10 p-3">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className={`h-2 rounded-full ${i === 0 ? "bg-white/60" : "bg-white/20"}`} />
              ))}
            </div>
            <div className="flex-1 space-y-3 p-4">
              <div className="text-sm font-semibold text-white">{p.name} POS</div>
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-12 rounded-lg bg-white/10 p-2">
                    <div className="h-1.5 w-1/2 rounded-full bg-white/30" />
                    <div className="mt-2 h-2.5 w-3/4 rounded-full" style={{ background: b }} />
                  </div>
                ))}
              </div>
              <div className="flex h-20 items-end gap-1.5 rounded-lg bg-white/5 p-2">
                {[40, 65, 50, 80, 60, 95, 70, 85].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 5 ? b : "rgb(255 255 255 / 0.18)" }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
