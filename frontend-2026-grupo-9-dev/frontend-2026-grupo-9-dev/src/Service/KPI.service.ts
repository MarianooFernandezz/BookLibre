import { graphqlQuery } from "./GraphQL.service";
import {
  type ActivityFeedItem,
  type CatalogHealth,
  type ConversionRateItem,
  type LeaderboardRow,
  type RatingItem,
} from "@Domain/KPI";

// ── Mock data ──────────────────────────────────────────────────────────────────

const MOCK_CONVERSION: ConversionRateItem[] = [
  {
    bookId: "1",
    title: "El Alquimista",
    clicks: 120,
    reservations: 45,
    conversionRate: 37.5,
  },
  {
    bookId: "2",
    title: "Cien años de soledad",
    clicks: 98,
    reservations: 23,
    conversionRate: 23.5,
  },
  {
    bookId: "3",
    title: "1984",
    clicks: 87,
    reservations: 31,
    conversionRate: 35.6,
  },
  {
    bookId: "4",
    title: "El Principito",
    clicks: 75,
    reservations: 28,
    conversionRate: 37.3,
  },
  {
    bookId: "5",
    title: "Dune",
    clicks: 64,
    reservations: 8,
    conversionRate: 12.5,
  },
];

const MOCK_LEADERBOARD: LeaderboardRow[] = [
  { user: "maria_garcia", bibliokarmas: 2340 },
  { user: "juan_perez", bibliokarmas: 1890 },
  { user: "ana_lopez", bibliokarmas: 1750 },
  { user: "carlos_m", bibliokarmas: 1340 },
  { user: "sofia_r", bibliokarmas: 980 },
];

const MOCK_CATALOG: CatalogHealth = {
  total: 250,
  prestados: 45,
  disponiblesNuncaReservados: 120,
  disponiblesReservadosAFuturo: 35,
  disponiblesDevueltos: 50,
};

// Los FQN espejan lo que manda el backend real (discriminator de la strategy).
// La traduccion a nombre legible la hace el front via bookTypeLabel().
const MOCK_RATINGS: RatingItem[] = [
  { bookType: "com.BookLibre.domain.CommonStrategy", averageRating: 1.1 },
  { bookType: "com.BookLibre.domain.DedicationStrategy", averageRating: 1.2 },
  { bookType: "com.BookLibre.domain.CollectableStrategy", averageRating: 1.6 },
];

const MOCK_FEED: ActivityFeedItem[] = [
  { id: "1", tipoEvento: "LIBRO_NUEVO", titulo: "Dune Messiah", fecha: "2026-05-30T14:23:00", usuario: "admin" },
  { id: "2", tipoEvento: "RESERVA_CONFIRMADA", titulo: "El Alquimista", fecha: "2026-05-29T09:10:00", usuario: "carlos_m" },
  { id: "3", tipoEvento: "LIBRO_NUEVO", titulo: "Foundation", fecha: "2026-05-28T18:45:00", usuario: "maria_garcia" },
  { id: "4", tipoEvento: "RESERVA_CONFIRMADA", titulo: "1984", fecha: "2026-05-27T11:30:00", usuario: "ana_lopez" },
  { id: "5", tipoEvento: "LIBRO_NUEVO", titulo: "Brave New World", fecha: "2026-05-26T08:00:00", usuario: "juan_perez" },
];

// ── GraphQL query ──────────────────────────────────────────────────────────────

// El backend expone averageRatingByBookType como query top-level y devuelve
// "type" (no "bookType"). El alias GraphQL evita un mapeo extra en el cliente.
const ALL_METRICS_QUERY = `
  query GetAllMetrics {
    conversionRate {
      bookId
      title
      clicks
      reservas
      tasaConversion
    }
    leaderboard {
      rows {
        user
        bibliokarmas
      }
    }
    catalogHealth {
      total
      prestados
      disponiblesNuncaReservados
      disponiblesReservadosAFuturo
      disponiblesDevueltos
    }
    averageRatingByBookType {
      bookType: type
      averageRating
    }
    activityFeed {
      id
      fecha
      tipoEvento
      titulo
      usuario
    }
  }
`;

// ── Service ────────────────────────────────────────────────────────────────────
type ConversionBackendRow = {
  bookId: string;
  title: string;
  clicks: number;
  reservas: number;
  tasaConversion: number;
};
type AllMetricsResponse = {
  conversionRate: ConversionBackendRow[];
  leaderboard: { rows: LeaderboardRow[] };
  catalogHealth: CatalogHealth;
  averageRatingByBookType: RatingItem[];
  activityFeed: ActivityFeedItem[];
};

export const kpiService = {
  async getAllMetrics() {
    try {
      const res = await graphqlQuery<AllMetricsResponse>(ALL_METRICS_QUERY);
      return {
        conversion: res.conversionRate.map((r) => ({
          bookId: r.bookId,
          title: r.title,
          clicks: r.clicks,
          reservations: r.reservas,
          conversionRate: r.tasaConversion * 100,
        })),
        leaderboard: res.leaderboard.rows,
        catalog: res.catalogHealth,
        ratings: res.averageRatingByBookType,
        feed: res.activityFeed,
      };
    } catch {
      console.warn("[KPI] GraphQL no disponible, usando mock data");
      return {
        conversion: MOCK_CONVERSION,
        leaderboard: MOCK_LEADERBOARD,
        catalog: MOCK_CATALOG,
        ratings: MOCK_RATINGS,
        feed: MOCK_FEED,
      };
    }
  },
};
