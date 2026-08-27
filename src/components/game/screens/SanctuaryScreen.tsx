import { Button } from "@/components/ui/button";
import { BASE_UPGRADES, GATES, SHADOWS } from "@/game/content";
import { MERCHANTS, hubStock } from "@/game/events";
import { armyFarmDps, baseCost, canRankUp, fmt } from "@/game/formulas";
import { useGame } from "@/game/store";
import type { Derived } from "@/game/types";
import { sfxShop, sfxUi } from "@/game/audio";
import { Panel } from "../bits";

export function SanctuaryScreen({ derived }: { derived: Derived }) {
  const player = useGame((s) => s.player);
  const shadows = useGame((s) => s.shadows);
  const farmBank = useGame((s) => s.farmBank);
  const base = useGame((s) => s.base);
  const resources = useGame((s) => s.resources);
  const flags = useGame((s) => s.flags);
  const deployFarm = useGame((s) => s.deployFarm);
  const claimFarm = useGame((s) => s.claimFarm);
  const setTab = useGame((s) => s.setTab);
  const tryRankUp = useGame((s) => s.tryRankUp);
  const upgradeBase = useGame((s) => s.upgradeBase);
  const reclaimThrone = useGame((s) => s.reclaimThrone);
  const hubShop = useGame((s) => s.hubShop);
  const setHubShop = useGame((s) => s.setHubShop);
  const buyOffer = useGame((s) => s.buyOffer);
  const inventory = useGame((s) => s.inventory);
  const rank = useGame((s) => canRankUp(s));
  const farmed = shadows.filter((s) => s.assignment === "farm");
  const farmGate = farmed[0]?.farmGateId ? GATES[farmed[0].farmGateId] : null;
  const farmGateId = farmed[0]?.farmGateId ?? null;
  const dps = useGame((s) => (farmGateId ? armyFarmDps(s, farmGateId) : 0));
  const broker = MERCHANTS.broker;
  const offers = hubStock(useGame.getState());
  const owned = new Set(inventory.map((i) => i.defId));

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-[28px] border border-border">
        <img src="/art/sanctuary.jpg" alt="" className="h-48 w-full object-cover sm:h-56" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4">
          <img
            src="/art/hero.jpg"
            alt=""
            className="size-16 rounded-2xl object-cover ring-1 ring-accent/40 sm:size-20"
          />
          <div>
            <p className="font-display text-xl leading-tight">{player.name}</p>
            <p className="text-xs text-muted">
              Shadows {shadows.length}/{derived.shadowCap} · Party {derived.partyCap} · Farm {derived.farmSlots}
            </p>
          </div>
        </div>
      </div>

      {rank && (
        <Panel className="border-gold/40 bg-gold/10">
          <p className="font-display text-gold">Rank promotion ready</p>
          <p className="mt-1 text-sm text-muted">The System will rewrite your tag to {rank}.</p>
          <Button
            variant="gold"
            className="mt-3"
            onClick={() => {
              sfxUi();
              tryRankUp();
            }}
          >
            Promote
          </Button>
        </Panel>
      )}

      {flags.tutorialGate && (
        <Panel className="border-accent/40 bg-accent/10">
          <p className="font-display text-accent">Daily Quest</p>
          <p className="mt-1 text-sm text-muted">Clear the Abandoned Station. The gate is waiting.</p>
          <Button variant="accent" className="mt-3" onClick={() => setTab("gates")}>
            Open gates
          </Button>
        </Panel>
      )}

      {flags["cleared-station"] && !flags.tutorialGate && (
        <Panel className="border-gold/30">
          <div className="flex items-center gap-3">
            <img src={broker.art} alt="" className="size-14 rounded-2xl object-cover object-top ring-1 ring-gold/40" />
            <div className="min-w-0">
              <p className="font-display text-gold">{broker.name}</p>
              <p className="text-sm text-muted">
                {flags.metBroker
                  ? "He found the Sanctuary. Gold still spends."
                  : "A stall will find you between waves. After that, he visits."}
              </p>
            </div>
          </div>
          {flags.metBroker && (
            <Button
              variant="gold"
              className="mt-3"
              onClick={() => {
                sfxShop();
                setHubShop(true);
              }}
            >
              Open stall
            </Button>
          )}
        </Panel>
      )}

      {flags["cleared-station"] && !flags.tutorialGate && (
        <Panel className="border-shadow/30">
          <p className="font-display text-shadow">Daily Abyss</p>
          <p className="mt-1 text-sm text-muted">
            A seeded wound. Costs one key. You have {resources.keys}. Layout rewrites at dawn.
          </p>
          <Button variant="shadow" className="mt-3" onClick={() => setTab("gates")}>
            Descend
          </Button>
        </Panel>
      )}

      <Panel>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-lg">Shadow farm</p>
            <p className="text-sm text-muted">
              {farmGate
                ? `${farmed.length} deployed · ${farmGate.name} · ${fmt(dps)} dps`
                : "No shadows farming. Deploy them."}
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
          <Yield k="Gold" v={fmt(farmBank.gold)} />
          <Yield k="Crystal" v={fmt(farmBank.crystals)} />
          <Yield k="Essence" v={fmt(farmBank.essence)} />
          <Yield k="Clears" v={fmt(farmBank.clears)} />
        </div>
        {farmed.length > 0 && farmGate && (
          <div className="mt-4 flex -space-x-2">
            {farmed.slice(0, 8).map((sh) => (
              <img
                key={sh.id}
                src={SHADOWS[sh.defId]?.art}
                alt={SHADOWS[sh.defId]?.name}
                className="size-9 rounded-full object-cover ring-2 ring-bg"
              />
            ))}
          </div>
        )}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button
            variant="shadow"
            onClick={() => {
              sfxUi();
              deployFarm();
            }}
          >
            Send to farm
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              sfxUi();
              claimFarm();
            }}
          >
            Claim all
          </Button>
        </div>
      </Panel>

      <div>
        <h2 className="font-display text-lg">Sanctuary works</h2>
        <div className="mt-3 space-y-2">
          {Object.values(BASE_UPGRADES).map((b) => {
            const lv = base.levels[b.id] ?? 0;
            const cost = baseCost(b.id, lv + 1);
            const maxed = lv >= b.max;
            const can = !maxed && resources.gold >= cost.gold && resources.crystals >= cost.crystals;
            return (
              <div key={b.id} className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-medium">{b.name}</p>
                    <p className="text-xs text-muted tabular">
                      {lv}/{b.max}
                    </p>
                  </div>
                  <p className="text-xs text-muted">{b.desc}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={!can}
                  onClick={() => {
                    sfxUi();
                    upgradeBase(b.id);
                  }}
                >
                  {maxed ? "Max" : `${fmt(cost.gold)}g`}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      {(player.rank === "Monarch" || flags["cleared-vestige"]) && (
        <Panel className="border-shadow/40">
          <p className="font-display text-shadow">Reclaim the Throne</p>
          <p className="mt-1 text-sm text-muted">
            Soft prestige. Keep shadows, skills, and a permanent multiplier. Rank returns to D.
          </p>
          <Button variant="shadow" className="mt-3" onClick={reclaimThrone}>
            Reclaim
          </Button>
        </Panel>
      )}

      {hubShop && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-bg/75 p-4 backdrop-blur-sm sm:items-center">
          <div className="animate-pop w-full max-w-md overflow-hidden rounded-[28px] border border-border bg-surface shadow-gold">
            <img src={broker.art} alt="" className="h-36 w-full object-cover object-top" />
            <div className="p-5">
              <p className="font-display text-[11px] tracking-[0.32em] text-gold uppercase">Sanctuary stall</p>
              <h2 className="mt-1 font-display text-2xl">{broker.name}</h2>
              <p className="mt-2 text-sm text-muted">{broker.greeting}</p>
              <ul className="mt-4 space-y-2">
                {offers.map((offer) => {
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
                          buyOffer(offer.id, "hub");
                        }}
                      >
                        {haveGear ? "Owned" : `${fmt(offer.gold)}g`}
                      </Button>
                    </li>
                  );
                })}
              </ul>
              <Button variant="outline" size="lg" className="mt-5 w-full" onClick={() => setHubShop(false)}>
                Close stall
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Yield({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl bg-inset px-2 py-2">
      <div className="text-[10px] tracking-wide text-muted uppercase">{k}</div>
      <div className="mt-0.5 font-medium tabular">{v}</div>
    </div>
  );
}
