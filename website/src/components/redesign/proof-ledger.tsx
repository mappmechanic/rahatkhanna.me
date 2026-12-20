"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ChoiceGroup } from "@/components/redesign/choice-group";
import { StatusPill } from "@/components/redesign/status-pill";
import { Eyebrow, SurfaceCard } from "@/components/brand/primitives";
import { DOMAIN_LABEL, HUB_FILTERS, type HubFilter, type LedgerView } from "@/content/hybrid-hub";
import { ledger, ledgerEntriesFor, plannedSlotsFor, type LedgerEntry } from "@/content/ledger";
import { cn } from "@/lib/utils";

export function ProofLedger({
  filter,
  onFilterChange,
}: {
  filter: HubFilter;
  onFilterChange: (filter: HubFilter) => void;
}) {
  const [views, setViews] = useState<Record<string, LedgerView>>({});
  const [schemaOpen, setSchemaOpen] = useState(false);
  const entries = ledgerEntriesFor(filter);
  const slots = plannedSlotsFor(filter);
  const filterLabel = HUB_FILTERS.find((item) => item.id === filter)?.label ?? "All";
  const cardWord = entries.length === 1 ? "proof card" : "proof cards";
  const slotWord = slots.length === 1 ? "planned 2027 slot" : "planned 2027 slots";
  const filterStatus =
    filter === "all"
      ? `Showing ${entries.length} ${cardWord} and ${slots.length} ${slotWord}.`
      : `Showing ${entries.length} ${cardWord} and ${slots.length} ${slotWord} for ${filterLabel}.`;

  return (
    <section id="ledger" className="relative scroll-mt-28 overflow-hidden px-4 py-12 sm:px-6 sm:py-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Living proof ledger</Eyebrow>
        <h2 className="max-w-4xl text-3xl font-semibold text-white md:text-5xl">
          Proof lives here. Social channels point back.
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 md:text-lg md:leading-8">
          rahatkhanna.me is the home for each piece of proof. LinkedIn, X, and YouTube point back to it. Videos play on YouTube, so this site does not host or serve video files.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <ChannelLink href={ledger.channels.linkedin} label="LinkedIn" />
          <ChannelLink href={ledger.channels.x} label="X" />
          <ChannelLink href={ledger.channels.youtube} label="YouTube" />
        </div>

        <div className="mt-8">
          <p id="ledger-filter-label" className="font-mission mb-3 text-xs uppercase tracking-normal text-space-signal">
            Domain filter
          </p>
          <ChoiceGroup
            label="Domain filter"
            labelledBy="ledger-filter-label"
            value={filter}
            onChange={onFilterChange}
            options={HUB_FILTERS.map((item) => ({ value: item.id, label: item.label }))}
          />
          <p className="sr-only" role="status" aria-live="polite">
            {filterStatus}
          </p>
        </div>

        <div id="ledger-results" className="scroll-mt-28" tabIndex={-1}>
          <div className={cn("mt-10", entries.length === 2 || entries.length === 4 ? "grid gap-4 xl:grid-cols-2" : "space-y-4")}>
            {entries.length > 0 ? (
              entries.map((entry) => (
                <LedgerCard
                  key={entry.id}
                  entry={entry}
                  view={views[entry.id] ?? "executive"}
                  onViewChange={(view) => setViews((current) => ({ ...current, [entry.id]: view }))}
                />
              ))
            ) : (
              <div className="telemetry-panel border-space-line p-4 sm:p-6">
                <p className="text-sm leading-7 text-slate-300">
                  No published ledger entry is listed for this lens yet. The planned 2027 slot below is the current public placeholder. Use All to see every proof card.
                </p>
              </div>
            )}
          </div>

          {slots.length > 0 ? (
            <div id="ledger-planned" className={cn("scroll-mt-28", entries.length > 0 ? "mt-8" : "mt-6")} tabIndex={-1}>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-semibold text-white">{ledger.plannedSeries.title}</h3>
                <StatusPill tone="ember">Planned 2027</StatusPill>
              </div>
              <ol className={cn("grid gap-4", slots.length > 1 && "lg:grid-cols-2")}>
                {slots.map((slot) => (
                  <li key={slot.id} className="ledger-series-card h-full">
                    <SurfaceCard className="flex h-full flex-col border-space-line/45 p-4 sm:p-5">
                      <div className="flex h-full flex-1 flex-col border-l-2 border-space-ember/80 pl-3 sm:pl-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-mission text-xs uppercase tracking-normal text-space-signal">
                            {DOMAIN_LABEL[slot.domain]}
                          </p>
                          <StatusPill tone="ember">{slot.pill}</StatusPill>
                        </div>
                        <p className="mt-3 text-sm font-semibold text-white">{slot.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-300">{slot.note}</p>
                        <div className="ledger-series-pills mt-auto flex flex-wrap items-center gap-2 border-t border-space-line/20 pt-3">
                          <ChannelLink
                            href={slot.youtubeId ? `https://www.youtube.com/shorts/${slot.youtubeId}` : ledger.channels.youtube}
                            label="YouTube Shorts"
                          />
                          <ChannelLink href={ledger.channels.linkedin} label="LinkedIn" />
                          <ChannelLink href={ledger.channels.x} label="X" />
                        </div>
                      </div>
                    </SurfaceCard>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>

        <div className="mt-10 border-t border-space-line/20 pt-4">
          <p className="mb-3 text-sm leading-6 text-slate-300">
            Founder and CTO history, the Packt book, and past talks:{" "}
            <Link
              href="/about"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-sky-100 underline decoration-space-line/50 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
            >
              About
            </Link>
            {" · "}
            <Link
              href="/speaking"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-sky-100 underline decoration-space-line/50 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal"
            >
              Speaking
            </Link>
          </p>
          <button
            type="button"
            aria-expanded={schemaOpen}
            onClick={() => setSchemaOpen((open) => !open)}
            className="inline-flex min-h-11 items-center text-sm text-slate-300 underline decoration-space-line/60 underline-offset-4 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal motion-reduce:transition-none"
          >
            {schemaOpen ? "Hide ledger schema" : "Ledger schema"}
          </button>
          {schemaOpen ? (
            <pre className="mt-3 overflow-x-auto rounded-md border border-space-line/25 bg-black/30 p-4 text-xs leading-6 text-slate-200">
              {JSON.stringify(
                {
                  home: ledger.home,
                  channels: ledger.channels,
                  entries: ledger.entries.map((entry) => entry.id),
                  plannedSeries: ledger.plannedSeries.slots.map((slot) => slot.id),
                },
                null,
                2,
              )}
            </pre>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function LedgerCard({
  entry,
  view,
  onViewChange,
}: {
  entry: LedgerEntry;
  view: LedgerView;
  onViewChange: (view: LedgerView) => void;
}) {
  return (
    <SurfaceCard className="ledger-proof-card flex h-full flex-col border-space-line/45 p-4 sm:p-5 md:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mission text-xs uppercase tracking-normal text-space-signal">
              {entry.label} · {DOMAIN_LABEL[entry.domain]}
            </p>
            <StatusPill tone={entry.pill === "Live Q&A" ? "mint" : entry.pill === "Lab Note" ? "ember" : "signal"}>
              {entry.pill}
            </StatusPill>
          </div>
          <h3 className="mt-2 text-2xl font-semibold text-white">{entry.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{entry.note}</p>
        </div>
      </div>

      <div className="mt-5">
        <ChoiceGroup
          label={`${entry.label} view`}
          value={view}
          onChange={onViewChange}
          className="ledger-view-toggle grid grid-cols-2 gap-0 overflow-hidden rounded-md border border-space-line sm:inline-grid"
          options={[
            { value: "executive", label: "Executive View" },
            { value: "failure", label: "Failure Mode" },
          ]}
        />
      </div>

      <div
        data-ledger-view={view}
        className={cn(
          "mt-5 grid flex-1 border-l-2 pl-3 sm:pl-4",
          view === "failure" ? "border-space-ember" : "border-[#38bdf8]",
        )}
      >
        <div
          className={cn("col-start-1 row-start-1 space-y-4", view !== "executive" && "invisible")}
          aria-hidden={view !== "executive"}
        >
          <Field label="Decision scope">{entry.executive.scope}</Field>
          <Field label="Multiplier">{entry.executive.multiplier}</Field>
          <Field label="Decision">{entry.executive.decision}</Field>
        </div>
        <div
          className={cn("col-start-1 row-start-1", view !== "failure" && "invisible")}
          aria-hidden={view !== "failure"}
        >
          <Field label="Failure mode">{entry.failureModeNote}</Field>
        </div>
      </div>

      <div className="ledger-card-pills mt-auto flex flex-wrap items-center gap-2 pt-4 sm:pt-5">
        {entry.youtubeId ? (
          <ChannelLink href={`https://www.youtube.com/shorts/${entry.youtubeId}`} label="Watch on YouTube" />
        ) : (
          <ChannelLink href={ledger.channels.youtube} label="YouTube channel" />
        )}
        {entry.linkedinUrl ? <ChannelLink href={entry.linkedinUrl} label="LinkedIn" /> : null}
        {entry.xUrl ? <ChannelLink href={entry.xUrl} label="X" /> : null}
        {entry.eventUrl ? <ChannelLink href={entry.eventUrl} label="Event page" /> : null}
      </div>
    </SurfaceCard>
  );
}

function Field({ label, children }: { label: string; children: string }) {
  return (
    <div className="border-t border-space-line/20 pt-4">
      <p className="font-mission text-xs uppercase tracking-normal text-space-signal">{label}</p>
      <p className="mt-2 text-sm leading-7 text-slate-200">{children}</p>
    </div>
  );
}

function ChannelLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-space-line px-3 py-2 text-sm text-sky-100 transition hover:border-space-signal hover:bg-space-signal/10 hover:text-white",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-space-signal motion-reduce:transition-none",
      )}
    >
      {label}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="sr-only">opens in a new tab</span>
    </a>
  );
}
