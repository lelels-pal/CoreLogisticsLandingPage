export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "What is CoreLogistics?",
    answer:
      "CoreLogistics is a unified distribution site operations platform by Stratacore that runs Control Tower, Gate & Yard, Warehouse Floor, and Driver Cab on one shared live operational record.",
  },
  {
    question: "How do Control Tower, Gate, Warehouse, and Driver stay in sync?",
    answer:
      "Every station reads and writes to the same trip, yard slot, dock door, and handling-unit record in real time. When a gate operator checks in a truck or assigns Dock DD1, Control Tower, Warehouse Floor, and Driver Cab reflect the update immediately.",
  },
  {
    question: "What is DVR Replay and how does it help resolve detention disputes?",
    answer:
      "DVR Replay lets planners scrub backward through operational history at 1x, 4x, or 10x speed directly on the site map. It surfaces exact check-in, yard slot, and dock turn timestamps so teams can audit detention claims and shift bottlenecks without hunting through CCTV.",
  },
  {
    question: "How do 3D Site Twin and Site Designer work together?",
    answer:
      "Site Designer lets teams paint gates, dock doors, yard slots, staging lanes, and storage racks—including Ambient, Bulky, Cold chain, and Hazmat zones—without code. Saved layouts automatically derive addressable locations and update Control Tower, Gate, and the Three.js 3D Site Twin together.",
  },
  {
    question: "What does the Agentic Copilot do, and can it move docks automatically?",
    answer:
      "The Agentic Copilot monitors live trips and dock schedules, explains root cause and impact when disruptions occur, and proposes 1-Click Apply fixes that re-check live facts before committing. Auto-Pilot only executes low and medium appointment reschedules; dock swaps and high or critical disruptions always stay with Control Tower planners.",
  },
  {
    question: "What devices and workstations does CoreLogistics support?",
    answer:
      "CoreLogistics is web-based and adapts to each operator's workstation: desktop screens for Control Tower planners, tablets and booth terminals for Gate & Yard, handhelds or standing terminals for Warehouse Floor, and mobile devices in the Driver Cab.",
  },
  {
    question: "How is CoreLogistics onboarded and deployed for a distribution site?",
    answer:
      "Onboarding follows a four-stage consultation process: Operational Discovery, Site Map & Role Modeling in Site Designer, a Guided Station Pilot on real hardware, and Full Site Rollout. Every site is configured around its physical yard layout, dock count, and shift handoffs.",
  },
];
