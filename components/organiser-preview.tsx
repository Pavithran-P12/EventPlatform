import { CheckCircleIcon, LogoMark } from "@/components/icons";

// Static product preview for the landing hero: an organiser's event screen
// with an entry pass being checked in at the gate. Sample data only.

const registrations = [
  { name: "Divya Ramesh", pass: "Paper presentation", status: "Checked in" },
  { name: "Arjun Krishnan", pass: "Coding contest", status: "Paid" },
  { name: "Fathima Nazreen", pass: "Technical quiz", status: "Paid" },
  { name: "Karthik Selvam", pass: "Coding contest", status: "Pending" },
  { name: "Sneha Iyer", pass: "Paper presentation", status: "Paid" },
] as const;

const statusDot: Record<(typeof registrations)[number]["status"], string> = {
  "Checked in": "bg-primary",
  Paid: "bg-[#8a8174]",
  Pending: "bg-marigold",
};

const stats = [
  { label: "Registered", value: "184", meta: "of 250 seats" },
  { label: "Fees collected", value: "₹50,400", meta: "168 paid" },
  { label: "Checked in", value: "112", meta: "since 08:30" },
];

// A fixed 9 x 9 pattern drawn like a pass code. Decorative, not scannable.
const CODE = [
  "111010111",
  "101001101",
  "111011111",
  "000110000",
  "110101011",
  "001011100",
  "111001010",
  "101110011",
  "111010101",
];

function PassCode() {
  return (
    <svg viewBox="0 0 9 9" className="h-14 w-14" aria-hidden="true" shapeRendering="crispEdges">
      {CODE.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "1" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1f1b16" />
          ) : null,
        ),
      )}
    </svg>
  );
}

function EntryPass() {
  // Notches are cut out with a mask at the perforation line (y = 152px),
  // so the pass reads correctly over the window and the page alike.
  const notch =
    "radial-gradient(circle 8px at 0 152px, #0000 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle 8px at 100% 152px, #0000 97%, #000) right / 51% 100% no-repeat";
  return (
    <div
      className="w-60 rounded-[14px] bg-[#fffdf8] shadow-[0_12px_32px_rgb(31_27_22/0.14)]"
      style={{ mask: notch, WebkitMask: notch }}
    >
      <div className="flex h-12 items-center justify-between rounded-t-[14px] bg-marigold px-4 text-[13px] text-[#3a2a05]">
        <span className="flex items-center gap-2">
          <LogoMark className="h-5 w-5" />
          Entry pass
        </span>
        <span>Day 1</span>
      </div>
      <div className="h-[104px] px-4 pt-4">
        <p className="text-[13px] text-muted-foreground">Thendral 2027</p>
        <p className="mt-1 text-lg font-medium leading-6 text-foreground">Divya Ramesh</p>
        <p className="mt-1 text-[13px] text-secondary-foreground">Paper presentation</p>
      </div>
      <div className="mx-4 border-t-[1.5px] border-dashed border-[#e4ddd1]" aria-hidden="true" />
      <div className="flex items-center gap-4 px-4 py-4">
        <PassCode />
        <div className="text-[13px]">
          <p className="font-mono text-foreground">TH27-0418</p>
          <p className="mt-1 flex items-center gap-1 text-primary">
            <CheckCircleIcon className="h-4 w-4" />
            Checked in 09:42
          </p>
        </div>
      </div>
    </div>
  );
}

export default function OrganiserPreview() {
  return (
    <div className="relative md:pb-16 md:pr-10">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
        <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
          <div className="min-w-0">
            <p className="truncate font-medium text-foreground">Thendral 2027 · Inter-college symposium</p>
            <p className="mt-1 truncate text-[13px] text-muted-foreground">
              14–15 Feb 2027 · Main Auditorium, Coimbatore
            </p>
          </div>
          <span className="hidden shrink-0 rounded-md border border-border px-2 py-1 text-xs text-secondary-foreground sm:inline">
            Registration open
          </span>
        </div>

        <dl className="grid grid-cols-3 border-b border-border">
          {stats.map((stat, i) => (
            <div key={stat.label} className={`px-4 py-4 sm:px-6 ${i > 0 ? "border-l border-border" : ""}`}>
              <dt className="text-[13px] text-muted-foreground">{stat.label}</dt>
              <dd className="mt-1 text-xl font-medium tabular-nums text-foreground sm:text-2xl">{stat.value}</dd>
              <dd className="mt-1 font-mono text-xs text-muted-foreground">{stat.meta}</dd>
            </div>
          ))}
        </dl>

        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-[13px] text-muted-foreground">
              <th className="px-6 pb-2 pt-4 font-normal">Participant</th>
              <th className="px-6 pb-2 pt-4 font-normal">Status</th>
              <th className="hidden px-6 pb-2 pt-4 font-normal sm:table-cell">Pass</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((row) => (
              <tr key={row.name} className="h-10 border-t border-border/70">
                <td className="px-6 text-foreground">{row.name}</td>
                <td className="px-6 text-secondary-foreground">
                  <span className="inline-flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${statusDot[row.status]}`} />
                    {row.status}
                  </span>
                </td>
                <td className="hidden px-6 text-muted-foreground sm:table-cell">{row.pass}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="h-4" />
      </div>

      <div className="absolute bottom-0 right-0 hidden rotate-[-2deg] md:block">
        <EntryPass />
      </div>
    </div>
  );
}
