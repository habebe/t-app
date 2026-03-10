import { GivingSettings } from "@/lib/sanity/types";

type Props = {
  settings: GivingSettings | null;
  campaignNote?: string;
};

type Method = {
  label: string;
  value: string;
  href?: string;
  icon: React.ReactNode;
  instruction: string;
};

function ZelleIcon() {
  return (
    <svg viewBox="0 0 40 40" className="size-7 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#6B1EBE" />
      <text x="20" y="27" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold" fontFamily="sans-serif">Z</text>
    </svg>
  );
}

function CashAppIcon() {
  return (
    <svg viewBox="0 0 40 40" className="size-7 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#00D632" />
      <text x="20" y="27" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="sans-serif">$</text>
    </svg>
  );
}

function VenmoIcon() {
  return (
    <svg viewBox="0 0 40 40" className="size-7 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#3D95CE" />
      <text x="20" y="27" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Vm</text>
    </svg>
  );
}

function PayPalIcon() {
  return (
    <svg viewBox="0 0 40 40" className="size-7 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#003087" />
      <text x="20" y="27" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" fontFamily="sans-serif">PP</text>
    </svg>
  );
}

export default function PaymentInstructions({ settings, campaignNote }: Props) {
  const methods: Method[] = [];

  if (settings?.zelle_handle) {
    methods.push({
      label: "Zelle",
      value: settings.zelle_handle,
      icon: <ZelleIcon />,
      instruction: `Send to ${settings.zelle_handle} via your bank's Zelle feature — no app download needed.`,
    });
  }
  if (settings?.cashapp_handle) {
    methods.push({
      label: "Cash App",
      value: settings.cashapp_handle,
      icon: <CashAppIcon />,
      instruction: `Open Cash App and pay to ${settings.cashapp_handle}.`,
    });
  }
  if (settings?.venmo_handle) {
    methods.push({
      label: "Venmo",
      value: settings.venmo_handle,
      icon: <VenmoIcon />,
      instruction: `Open Venmo and pay to ${settings.venmo_handle}.`,
    });
  }
  if (settings?.paypal_link) {
    methods.push({
      label: "PayPal",
      value: "paypal.me link",
      href: settings.paypal_link,
      icon: <PayPalIcon />,
      instruction: "Click the link to donate securely via PayPal.",
    });
  }

  const hasCheck = settings?.check_payable_to || settings?.mailing_address;

  if (methods.length === 0 && !hasCheck) return null;

  return (
    <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-5 space-y-4">
      <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider">
        How to Send Your Gift
      </h3>

      {campaignNote && (
        <p className="text-sm text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
          {campaignNote}
        </p>
      )}

      {methods.length > 0 && (
        <div className="space-y-3">
          {methods.map((m) => (
            <div key={m.label} className="flex items-start gap-3">
              {m.icon}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  {m.label}
                  {m.href ? (
                    <a
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 text-indigo-400 hover:text-indigo-300 text-xs underline"
                    >
                      Open link
                    </a>
                  ) : (
                    <span className="ml-2 font-mono text-indigo-300 text-sm select-all">
                      {m.value}
                    </span>
                  )}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{m.instruction}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {hasCheck && (
        <div className="border-t border-gray-700 pt-4">
          <p className="text-sm font-semibold text-white mb-1">Check / Money Order</p>
          {settings?.check_payable_to && (
            <p className="text-sm text-gray-300">
              Make payable to:{" "}
              <span className="font-medium text-white">{settings.check_payable_to}</span>
            </p>
          )}
          {settings?.mailing_address && (
            <p className="text-sm text-gray-400 mt-1 whitespace-pre-line">
              {settings.mailing_address}
            </p>
          )}
        </div>
      )}

      <p className="text-xs text-gray-500 pt-1">
        Please include your name and the fund/campaign name in the memo or payment note.
        Your generosity sustains our community.
      </p>
    </div>
  );
}
