import { CampaignStatus } from "@/lib/sanity/types";

type Props = {
  current: number;
  goal: number;
  status: CampaignStatus;
  donorCount?: number;
  endDate?: string;
  size?: "sm" | "lg";
};

function daysRemaining(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  return Math.max(0, Math.ceil((end.getTime() - now.getTime()) / 86_400_000));
}

export default function CampaignProgressBar({
  current,
  goal,
  status,
  donorCount,
  endDate,
  size = "lg",
}: Props) {
  const pct = goal > 0 ? Math.min(100, Math.round((current / goal) * 100)) : 0;
  const reached = status === "completed" || pct >= 100;
  const days = endDate ? daysRemaining(endDate) : null;

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <div className="w-full">
      {/* Status badge */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {reached ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-500/20 text-green-400">
              Goal Reached!
            </span>
          ) : status === "paused" ? (
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-600/40 text-gray-400">
              Paused
            </span>
          ) : status === "cancelled" ? (
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-500/20 text-red-400">
              Cancelled
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400">
              Active
            </span>
          )}
          {days !== null && !reached && (
            <span className="text-xs text-gray-400">
              {days === 0 ? "Last day!" : `${days} day${days !== 1 ? "s" : ""} left`}
            </span>
          )}
        </div>
        <span className={`font-semibold text-white ${size === "sm" ? "text-sm" : "text-base"}`}>
          {pct}% funded
        </span>
      </div>

      {/* Bar */}
      <div className="w-full bg-gray-700 rounded-full overflow-hidden" style={{ height: size === "sm" ? 6 : 10 }}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            reached ? "bg-green-500" : "bg-indigo-500"
          }`}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      {/* Amounts */}
      <div className="flex items-center justify-between mt-2">
        <div>
          <span className={`font-bold text-white ${size === "sm" ? "text-base" : "text-xl"}`}>
            {fmt(current)}
          </span>
          <span className={`text-gray-400 ml-1 ${size === "sm" ? "text-xs" : "text-sm"}`}>
            raised of {fmt(goal)}
          </span>
        </div>
        {donorCount !== undefined && donorCount > 0 && (
          <span className="text-xs text-gray-400">{donorCount} donor{donorCount !== 1 ? "s" : ""}</span>
        )}
      </div>
    </div>
  );
}
