import { useState, useEffect } from "react";
import {
  TrendUp,
  Trophy,
  Books,
  Star,
  ClockCounterClockwise,
  BookOpen,
  CheckCircle,
  ArrowsClockwise,
} from "@phosphor-icons/react";
import {
  type ActivityFeedItem,
  type CatalogHealth,
  type ConversionRateItem,
  type LeaderboardRow,
  type RatingItem,
  bookTypeLabel,
} from "@Domain/KPI";

import { kpiService } from "@Service/KPI.service";
import { API_URL } from "@Service/Config";
import "./Metricas.css";

interface KPIData {
  conversion: ConversionRateItem[];
  leaderboard: LeaderboardRow[];
  catalog: CatalogHealth;
  ratings: RatingItem[];
  feed: ActivityFeedItem[];
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function KPICard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-(--color-background-card) rounded-2xl p-6 shadow-sm flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="text-(--color-button-blue)">{icon}</span>
        <h3 className="font-semibold text-(--color-text-black) text-base">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function Skeleton() {
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-8 rounded-xl bg-gray-100" />
      ))}
    </div>
  );
}

// ── KPI panels ─────────────────────────────────────────────────────────────────

function ConversionPanel({ items }: { items: ConversionRateItem[] }) {
  const rateColor = (r: number) =>
    r >= 30 ? "bg-green-100 text-green-700"
    : r >= 15 ? "bg-yellow-100 text-yellow-700"
    : "bg-red-100 text-red-700";

  return (
    <div className="overflow-x-auto min-w-0">
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-(--color-text-grey) border-b border-(--color-border-light-grey)">
          <th className="pb-2 font-medium">#</th>
          <th className="pb-2 font-medium">Libro</th>
          <th className="pb-2 pl-3 font-medium text-right">Clicks</th>
          <th className="pb-2 pl-3 font-medium text-right">Reservas</th>
          <th className="pb-2 pl-3 font-medium text-right">Tasa</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, i) => (
          <tr
            key={item.bookId}
            className="border-b border-(--color-border-light-grey) last:border-0"
          >
            <td className="py-2.5 text-(--color-text-grey) text-xs">{i + 1}</td>
            <td className="py-2.5 font-medium text-(--color-text-black) max-w-24 sm:max-w-36 truncate">
              {item.title}
            </td>
            <td className="py-2.5 pl-3 text-right text-(--color-text-grey) tabular-nums">
              {item.clicks}
            </td>
            <td className="py-2.5 pl-3 text-right text-(--color-text-grey) tabular-nums">
              {item.reservations}
            </td>
            <td className="py-2.5 pl-3 text-right">
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${rateColor(item.conversionRate)}`}
              >
                {item.conversionRate.toFixed(1)}%
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

function LeaderboardPanel({ items }: { items: LeaderboardRow[] }) {
  const medalColor = (rank: number) =>
    rank === 1 ? "text-yellow-500"
    : rank === 2 ? "text-gray-400"
    : rank === 3 ? "text-amber-600"
    : "text-(--color-text-grey)";

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-gray-50"
        >
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-(--color-text-black)">
              {item.user}
            </span>
            {i + 1 < 4 ?
              <Trophy size={18} weight="fill" className={medalColor(i + 1)} />
            : <></>}
          </div>
          <span className="text-sm font-bold text-(--color-button-blue)">
            {item.bibliokarmas.toLocaleString()} BK
          </span>
        </div>
      ))}
    </div>
  );
}

function CatalogPanel({ data }: { data: CatalogHealth }) {
  const stats = [
    {
      label: "Total",
      value: data.total,
      color: "bg-blue-50 text-blue-700 border border-blue-100",
    },
    {
      label: "Prestados",
      value: data.prestados,
      color: "bg-red-50 text-red-700 border border-red-100",
    },
    {
      label: "Nunca\nreservados",
      value: data.disponiblesNuncaReservados,
      color: "bg-green-50 text-green-700 border border-green-100",
    },
    {
      label: "Reservados\na futuro",
      value: data.disponiblesReservadosAFuturo,
      color: "bg-yellow-50 text-yellow-700 border border-yellow-100",
    },
    {
      label: "Devueltos",
      value: data.disponiblesDevueltos,
      color: "bg-purple-50 text-purple-700 border border-purple-100",
    },
  ];

  const pct = (v: number) =>
    data.total > 0 ? ((v / data.total) * 100).toFixed(0) + "%" : "0%";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`rounded-xl p-3 text-center ${s.color}`}
          >
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-xs mt-1 leading-snug whitespace-pre-line">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* stacked bar */}
      <div className="flex rounded-full overflow-hidden h-2.5 gap-px">
        <div
          className="bg-red-400 transition-all"
          style={{ width: pct(data.prestados) }}
        />
        <div
          className="bg-green-400 transition-all"
          style={{ width: pct(data.disponiblesNuncaReservados) }}
        />
        <div
          className="bg-yellow-400 transition-all"
          style={{ width: pct(data.disponiblesReservadosAFuturo) }}
        />
        <div
          className="bg-purple-400 transition-all"
          style={{ width: pct(data.disponiblesDevueltos) }}
        />
      </div>
    </div>
  );
}

function RatingsPanel({ items }: { items: RatingItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => {
        const full = Math.floor(item.averageRating);
        const empty = 5 - Math.ceil(item.averageRating);
        const half = 5 - full - empty;

        return (
          <div key={item.bookType}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <BookOpen size={15} className="text-(--color-text-grey)" />
                <span className="text-sm font-medium text-(--color-text-black)">
                  {bookTypeLabel(item.bookType)}
                </span>
              </div>
              <span className="text-sm font-bold text-(--color-text-black)">
                {item.averageRating.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: full }, (_, i) => (
                <Star
                  key={`f${i}`}
                  size={16}
                  weight="fill"
                  className="text-yellow-400"
                />
              ))}
              {Array.from({ length: half }, (_, i) => (
                <Star
                  key={`h${i}`}
                  size={16}
                  weight="duotone"
                  className="text-yellow-400"
                />
              ))}
              {Array.from({ length: empty }, (_, i) => (
                <Star
                  key={`e${i}`}
                  size={16}
                  weight="regular"
                  className="text-gray-200"
                />
              ))}
              <div className="ml-2 flex-1 bg-gray-100 rounded-full h-1.5">
                <div
                  className="bg-yellow-400 h-1.5 rounded-full"
                  style={{ width: `${(item.averageRating / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function FeedPanel({ items }: { items: ActivityFeedItem[] }) {
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="space-y-2">
      {items.map((item) => {
        const isBook = item.tipoEvento === "LIBRO_NUEVO";

        return (
          <div
            key={item.id}
            className="feed-item flex items-start gap-3 px-4 py-3 rounded-xl bg-gray-50"
          >
            <div
              className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${isBook ? "bg-blue-100" : "bg-green-100"}`}
            >
              {isBook ?
                <Books size={14} className="text-blue-600" />
              : <CheckCircle size={14} className="text-green-600" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-(--color-text-black) truncate">
                {item.titulo}
              </p>
              <p className="text-xs text-(--color-text-grey)">
                {isBook ? "Nuevo libro" : "Reserva confirmada"} · @{item.usuario}
              </p>
            </div>
            <span className="text-xs text-(--color-text-grey) shrink-0 mt-0.5">
              {item.fecha ? fmt(item.fecha) : "—"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export const Metricas = () => {
  const [data, setData] = useState<KPIData | null>(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    kpiService.getAllMetrics().then((metrics) => {
      setData(metrics);
      setLoading(false);
    });
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (!data) return;
    const es = new EventSource(`${API_URL}/activity/sse`);
    es.onmessage = (e: MessageEvent) => {
      const ev = JSON.parse(e.data) as { fecha: string; tipoEvento: string; titulo: string; usuario: string };
      const newItem: ActivityFeedItem = {
        id: crypto.randomUUID(),
        fecha: ev.fecha,
        tipoEvento: ev.tipoEvento as ActivityFeedItem["tipoEvento"],
        titulo: ev.titulo,
        usuario: ev.usuario,
      };
      setData((prev) =>
        prev ? { ...prev, feed: [newItem, ...prev.feed].slice(0, 5) } : prev,
      );
    };
    es.onerror = () => es.close();
    return () => es.close();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data !== null]);

  return (
    <div className="p-4 sm:p-6 lg:p-10 max-w-8xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-(--color-text-black)">
            Tablero de Métricas
          </h1>
          <p className="text-(--color-text-grey) text-sm mt-1">
            Métricas clave del sistema en tiempo real.
          </p>
        </div>
        <button
          onClick={load}
          disabled={loading}
          className="flex items-center gap-2 text-sm font-medium text-(--color-button-blue) hover:opacity-80 transition-opacity disabled:opacity-40"
        >
          <ArrowsClockwise
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Actualizar
        </button>
      </div>

      {/* Row 1: Leaderboard · Catálogo · Calificaciones */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <KPICard title="Leaderboard de Comunidad" icon={<Trophy size={20} />}>
          {loading ?
            <Skeleton />
          : <LeaderboardPanel items={data!.leaderboard} />}
        </KPICard>

        <KPICard title="Estado del Catálogo" icon={<Books size={20} />}>
          {loading ?
            <Skeleton />
          : <CatalogPanel data={data!.catalog} />}
        </KPICard>

        <KPICard title="Análisis de Calificaciones" icon={<Star size={20} />}>
          {loading ?
            <Skeleton />
          : <RatingsPanel items={data!.ratings} />}
        </KPICard>
      </div>

      {/* Row 2: Conversión · Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <KPICard title="Tasa de Conversión" icon={<TrendUp size={20} />}>
          {loading ?
            <Skeleton />
          : <ConversionPanel items={data!.conversion} />}
        </KPICard>

        <KPICard
          title="Feed de Actividad Reciente"
          icon={<ClockCounterClockwise size={20} />}
        >
          {loading ?
            <Skeleton />
          : <FeedPanel items={data!.feed} />}
        </KPICard>
      </div>
    </div>
  );
};
