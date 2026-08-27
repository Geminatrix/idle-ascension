import { Button } from "@/components/ui/button";
import { ENCOUNTERS, MERCHANTS } from "@/game/events";
import { fmt } from "@/game/formulas";
import { useGame } from "@/game/store";
import { sfxEvent, sfxShop, sfxUi } from "@/game/audio";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

export function EventOverlay() {
  const combat = useGame((s) => s.combat);
  const resources = useGame((s) => s.resources);
  const inventory = useGame((s) => s.inventory);
  const resolveEncounter = useGame((s) => s.resolveEncounter);
  const buyOffer = useGame((s) => s.buyOffer);
  const enc = combat?.encounter;
  const def = enc ? ENCOUNTERS[enc.id] : null;

  useEffect(() => {
    if (!enc || !def) return;
    if (def.kind === "shop") sfxShop();
    else sfxEvent();
  }, [enc?.id, def?.kind]);

  if (!combat || !enc || !def) return null;
  const merchant = def.merchant ? MERCHANTS[def.merchant] : null;
  const owned = new Set(inventory.map((i) => i.defId));

  return (
    <div className="absolute inset-0 z-20 flex items-end justify-center bg-bg/70 p-4 backdrop-blur-sm sm:items-center">
      <div className="animate-pop max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[28px] border border-border bg-surface shadow-glow">
        {(def.art || merchant?.art) && (
          <img
            src={def.art ?? merchant?.art}
            alt=""
            className="h-40 w-full object-cover object-top"
          />
        )}
        <div className="p-5">
          <p className="font-display text-[11px] tracking-[0.32em] text-accent uppercase">{def.kicker}</p>
          <h2 className="mt-1 font-display text-2xl leading-tight">{def.title}</h2>
          {merchant && <p className="mt-1 text-xs text-gold">{merchant.name} · {merchant.title}</p>}
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">{def.body}</p>
          {merchant && <p className="mt-2 text-sm text-fg">{merchant.greeting}</p>}

          {def.kind === "shop" && (
            <ul className="mt-4 space-y-2">
              {enc.shopOffers.map((offer) => {
                const haveGear = Boolean(offer.itemId && owned.has(offer.itemId));
                const can =
                  !haveGear &&
                  resources.gold >= offer.gold &&
                  resources.crystals >= (offer.crystals ?? 0);
                return (
                  <li
                    key={offer.id}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-raised px-3 py-2"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{offer.name}</p>
                      <p className="text-[11px] text-muted">{offer.blurb}</p>
                    </div>
                    <Button
                      size="sm"
                      variant={can ? "gold" : "outline"}
                      disabled={!can}
                      onClick={() => {
                        sfxUi();
                        buyOffer(offer.id, "combat");
                      }}
                    >
                      {haveGear ? "Owned" : `${fmt(offer.gold)}g`}
                    </Button>
                  </li>
                );
              })}
            </ul>
          )}

          <div className={cn("mt-5 grid gap-2", def.choices.length > 1 ? "grid-cols-1" : "grid-cols-1")}>
            {def.choices.map((ch) => (
              <Button
                key={ch.id}
                variant={def.kind === "shop" ? "outline" : "accent"}
                size="lg"
                className="w-full"
                onClick={() => {
                  sfxUi();
                  resolveEncounter(ch.id);
                }}
              >
                {ch.label}
                {ch.costGold ? ` · ${fmt(ch.costGold)}g` : ""}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SystemTicker({
  kicker,
  text,
}: {
  kicker: string;
  text: string;
}) {
  return (
    <div className="animate-ticker pointer-events-none mx-4 mt-2 rounded-xl border border-accent/35 bg-bg/80 px-3 py-2 shadow-glow backdrop-blur-md">
      <p className="font-display text-[10px] tracking-[0.28em] text-accent uppercase">{kicker}</p>
      <p className="mt-0.5 text-xs leading-snug text-fg">{text}</p>
    </div>
  );
}
