import { useState, useEffect } from "react";
import {
  TrendUp,
  Trophy,
  Books,
  Star,
  ClockCounterClockwise,
  BookOpen,
  CheckCircle,
} from "@phosphor-icons/react";
import { kpiService } from "@Service/KPI.service";
import {
  type ConversionRateItem,
  type LeaderboardRow,
  type CatalogHealth,
  type RatingItem,
  type ActivityFeedItem,
  bookTypeLabel,
} from "@Domain/KPI";

interface KPIData {
  conversion: ConversionRateItem[];
  leaderboard: LeaderboardRow[];
  catalog: CatalogHealth;
  ratings: RatingItem[];
  feed: ActivityFeedItem[];
}

const TABS = [
  { label: "Conversión", icon: <TrendUp size={16} /> },
  { label: "Leaderboard", icon: <Trophy size={16} /> },
  { label: "Catálogo", icon: <Books size={16} /> },
  { label: "Calificaciones", icon: <Star size={16} /> },
  { label: "Actividad", icon: <ClockCounterClockwise size={16} /> },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function ConversionTab({ items }: { items: ConversionRateItem[] }) {
  const rateColor = (rate: number) => {
    if (rate >= 30) return "bg-green-100 text-green-700";
    if (rate >= 15) return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-(--color-text-grey) border-b border-(--color-border-light-grey)">
          <th className="pb-2 font-medium">#</th>
          <th className="pb-2 font-medium">Libro</th>
          <th className="pb-2 font-medium text-right">Clicks</th>
          <th className="pb-2 font-medium text-right">Reservas</th>
          <th className="pb-2 font-medium text-right">Tasa</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, i) => (
          <tr key={item.bookId} className="border-b border-(--color-border-light-grey) last:border-0">
            <td className="py-2 text-(--color-text-grey)">{i + 1}</td>
            <td className="py-2 font-medium text-(--color-text-black) max-w-40 truncate">{item.title}</td>
            <td className="py-2 text-right text-(--color-text-grey)">{item.clicks}</td>
            <td className="py-2 text-right text-(--color-text-grey)">{item.reservations}</td>
            <td className="py-2 text-right">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${rateColor(item.conversionRate)}`}>
                {item.conversionRate.toFixed(1)}%
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function LeaderboardTab({ items }: { items: LeaderboardRow[] }) {
  const medalColor = (rank: number) => {
    if (rank === 1) return "text-yellow-500";
    if (rank === 2) return "text-gray-400";
    if (rank === 3) return "text-amber-600";
    return "text-(--color-text-grey)";
  };

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div
          key={item.user}
          className="flex items-center justify-between px-3 py-2 rounded-xl bg-gray-50"
        >
          <div className="flex items-center gap-3">
            <Trophy size={18} weight="fill" className={medalColor(i + 1)} />
            <span className="text-sm font-medium text-(--color-text-black)">
              {item.user}
            </span>
          </div>
          <span className="text-sm font-semibold text-(--color-button-blue)">
            {item.bibliokarmas.toLocaleString()} BK
          </span>
        </div>
      ))}
    </div>
  );
}

function CatalogTab({ data }: { data: CatalogHealth }) {
  const stats = [
    { label: "Total", value: data.total, color: "bg-blue-50 text-blue-700" },
    { label: "Prestados", value: data.prestados, color: "bg-red-50 text-red-700" },
    { label: "Nunca reservados", value: data.disponiblesNuncaReservados, color: "bg-green-50 text-green-700" },
    { label: "Reservados a futuro", value: data.disponiblesReservadosAFuturo, color: "bg-yellow-50 text-yellow-700" },
    { label: "Devueltos", value: data.disponiblesDevueltos, color: "bg-purple-50 text-purple-700" },
  ];

  return (
    <div className="grid grid-cols-5 gap-3">
      {stats.map((s) => (
        <div key={s.label} className={`rounded-xl p-3 text-center ${s.color}`}>
          <p className="text-2xl font-bold">{s.value}</p>
          <p className="text-xs mt-1 leading-tight">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

function RatingsTab({ items }: { items: RatingItem[] }) {
  const stars = (rating: number) => {
    const full = Math.floor(rating);
    const partial = rating - full;
    return Array.from({ length: 5 }, (_, i) => {
      if (i < full) return "full";
      if (i === full && partial >= 0.5) return "half";
      return "empty";
    });
  };

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.bookType} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen size={16} className="text-(--color-text-grey)" />
            <span className="text-sm font-medium text-(--color-text-black)">
              {bookTypeLabel(item.bookType)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {stars(item.averageRating).map((type, i) => (
                <Star
                  key={i}
                  size={14}
                  weight={type === "empty" ? "regular" : "fill"}
                  className={type === "empty" ? "text-gray-300" : "text-yellow-400"}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-(--color-text-black) w-8 text-right">
              {item.averageRating.toFixed(1)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function FeedTab({ items }: { items: ActivityFeedItem[] }) {
  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("es-AR", { day: "2-digit", month: "short" });

  return (
    <div className="space-y-2">
      {items.map((item) => {
        const isBook = item.tipoEvento === "LIBRO_NUEVO";

        return (
          <div key={item.id} className="flex items-center gap-3 px-3 py-2 rounded-xl bg-gray-50">
            <div className={`p-1.5 rounded-lg ${isBook ? "bg-blue-100" : "bg-green-100"}`}>
              {isBook
                ? <Books size={14} className="text-blue-600" />
                : <CheckCircle size={14} className="text-green-600" />
              }
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-(--color-text-black) truncate">{item.titulo}</p>
              <p className="text-xs text-(--color-text-grey)">
                {isBook ? "Nuevo libro" : "Reserva confirmada"} · @{item.usuario}
              </p>
            </div>
            <span className="text-xs text-(--color-text-grey) shrink-0">
              {item.fecha ? formatDate(item.fecha) : "—"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export const KPIDashboard = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<KPIData | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    kpiService.getAllMetrics().then((metrics) => {
      if (!cancelled) {
        setData(metrics);
        setLoading(false);
      }
    });

    return () => { cancelled = true; };
  }, []);

  const renderContent = () => {
    if (loading || !data) {
      return (
        <div className="flex items-center justify-center h-28 text-(--color-text-grey) text-sm">
          Cargando métricas...
        </div>
      );
    }

    switch (activeTab) {
      case 0: return <ConversionTab items={data.conversion} />;
      case 1: return <LeaderboardTab items={data.leaderboard} />;
      case 2: return <CatalogTab data={data.catalog} />;
      case 3: return <RatingsTab items={data.ratings} />;
      case 4: return <FeedTab items={data.feed} />;
      default: return null;
    }
  };

  return (
    <div className="flex justify-center mt-4">
      <div className="bg-(--color-background-card) rounded-2xl p-8 shadow-sm w-full max-w-8xl mx-auto">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-(--color-text-black) mb-1">
            Tablero de KPIs
          </h2>
          <p className="text-(--color-text-grey) text-sm">
            Métricas clave del sistema en tiempo real.
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 border-b border-(--color-border-light-grey) mb-5 overflow-x-auto no-scrollbar">
          {TABS.map((tab, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${
                activeTab === i
                  ? "border-(--color-button-blue) text-(--color-button-blue)"
                  : "border-transparent text-(--color-text-grey) hover:text-(--color-text-black)"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="min-h-28">{renderContent()}</div>
      </div>
    </div>
  );
};
