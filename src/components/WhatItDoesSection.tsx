import { Layers, MonitorSmartphone, Radio } from "lucide-react";
import { scrubEach, scrubIn, useScrollReveal } from "@/lib/motion";

const PILLARS = [
  {
    icon: Layers,
    title: "Unified Dispatch to Dock",
    description:
      "Connects trip planning, gate check-in, dock scheduling, and floor execution on a single operational record—replacing fragmented spreadsheets and radio calls.",
    accent: "text-[var(--cl-blue)] bg-[var(--cl-blue)]/10 border-[var(--cl-blue)]/20",
  },
  {
    icon: MonitorSmartphone,
    title: "Role-Built Workspaces",
    description:
      "Gives planners, gate guards, warehouse staff, and drivers dedicated task screens sized for desks, handhelds, or cabs—without exposing irrelevant clutter.",
    accent: "text-[var(--cl-teal)] bg-[var(--cl-teal)]/10 border-[var(--cl-teal)]/20",
  },
  {
    icon: Radio,
    title: "Shared Real-Time Truth",
    description:
      "Every arrival, yard move, pallet scan, and exception updates the same live site picture instantly so every team acts on current state.",
    accent: "text-[var(--cl-green)] bg-[var(--cl-green)]/10 border-[var(--cl-green)]/20",
  },
] as const;

const STATION_MATRIX = [
  {
    station: "Control Tower",
    role: "Planners & Dispatchers",
    workstation: "Desktop",
    workflows: "Live site map, 5-column dispatch, 3D Twin, DVR Replay, Site Designer, Copilot",
    output: "Trip dispatch, dock schedule, audit timeline",
  },
  {
    station: "Gate & Yard",
    role: "Yard Guards & Gate Operators",
    workstation: "Tablet / Gate Booth",
    workflows: "Plate check-in/out, yard slot & dock assignment, detention alerts",
    output: "Arrival timestamp, yard slot, dock door status",
  },
  {
    station: "Warehouse Floor",
    role: "Floor Leads & Receivers",
    workstation: "Handheld / Floor Terminal",
    workflows: "Receive, Sort, Putaway, Pick & Stage, Load, Stock, cold-chain watch",
    output: "Receipt reconciliation, SKU progress, staged HUs",
  },
  {
    station: "Driver Cab",
    role: "Fleet Drivers",
    workstation: "Mobile Cab",
    workflows: "Turn-by-turn route, geofenced stops, digital waybill, issue report",
    output: "Arrival confirmation, e-POD, closed trip record",
  },
] as const;

function revealOverview(root: HTMLElement) {
  const header = root.querySelector("[data-reveal='header']");
  const cards = root.querySelectorAll("[data-reveal='card']");
  const matrix = root.querySelector("[data-reveal='matrix']");
  if (header) scrubIn(header, { y: 28 }, { start: 92, end: 68 });
  if (cards.length) scrubEach(cards, { y: 36 }, { start: 90, end: 60 });
  if (matrix) scrubIn(matrix, { y: 32 }, { start: 92, end: 64 });
}

export function WhatItDoesSection() {
  const sectionRef = useScrollReveal<HTMLElement>(revealOverview);

  return (
    <section
      ref={sectionRef}
      id="what-it-does"
      aria-labelledby="what-it-does-heading"
      className="relative py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div data-reveal="header" className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cl-blue)] mb-3">
            What CoreLogistics Does
          </p>
          <h2
            id="what-it-does-heading"
            className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-foreground leading-[1.08] mb-4"
          >
            One operational record for the entire distribution site.
          </h2>
          <p
            id="what-it-does-summary"
            className="text-base sm:text-lg text-muted-foreground leading-relaxed m-0"
          >
            Most distribution sites run on disconnected tools—one for dispatch, another at the gate, clipboards on the floor, and phone calls to drivers. CoreLogistics brings every station onto a single live system so freight moves without blind spots.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.title}
                data-reveal="card"
                className="glass-panel rounded-[22px] p-6 sm:p-7 flex flex-col gap-4"
              >
                <div
                  className={`w-10 h-10 rounded-[12px] border flex items-center justify-center ${pillar.accent}`}
                  aria-hidden="true"
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed m-0">
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div data-reveal="matrix" className="mt-8 sm:mt-10 glass-panel rounded-[22px] overflow-hidden">
          <div className="px-5 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-[var(--cl-border)]">
            <h3 className="text-lg sm:text-xl font-bold tracking-[-0.02em] text-foreground m-0">
              How the four stations divide and sync the work
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="visually-hidden">
                CoreLogistics operational stations, target roles, devices, workflows, and synchronized outputs
              </caption>
              <thead>
                <tr className="border-b border-[var(--cl-border)] text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                  <th scope="col" className="py-3.5 pl-5 sm:pl-7 pr-4 whitespace-nowrap">
                    Station
                  </th>
                  <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                    Primary Role
                  </th>
                  <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                    Workstation
                  </th>
                  <th scope="col" className="py-3.5 px-4">
                    Core Workflows
                  </th>
                  <th scope="col" className="py-3.5 pl-4 pr-5 sm:pr-7">
                    Shared Record Output
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--cl-border)]">
                {STATION_MATRIX.map((row) => (
                  <tr key={row.station} className="align-top">
                    <th
                      scope="row"
                      className="py-3.5 pl-5 sm:pl-7 pr-4 font-bold text-foreground whitespace-nowrap"
                    >
                      {row.station}
                    </th>
                    <td className="py-3.5 px-4 text-foreground/90 whitespace-nowrap">{row.role}</td>
                    <td className="py-3.5 px-4 data-mono text-xs text-muted-foreground whitespace-nowrap">
                      {row.workstation}
                    </td>
                    <td className="py-3.5 px-4 text-muted-foreground leading-relaxed min-w-[220px]">
                      {row.workflows}
                    </td>
                    <td className="py-3.5 pl-4 pr-5 sm:pr-7 text-foreground/90 leading-relaxed min-w-[200px]">
                      {row.output}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
