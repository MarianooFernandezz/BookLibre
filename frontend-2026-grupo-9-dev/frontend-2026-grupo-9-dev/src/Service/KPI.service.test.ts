import { describe, it, expect, vi, beforeEach } from "vitest";

// Mockeamos el primitivo de GraphQL para no pegarle a la red.
// La ruta debe coincidir con la que importa KPI.service.ts ("./GraphQL.service").
vi.mock("./GraphQL.service", () => ({
  graphqlQuery: vi.fn(),
}));

import { graphqlQuery } from "./GraphQL.service";
import { kpiService } from "./KPI.service";

const mockedQuery = vi.mocked(graphqlQuery);

// Respuesta "feliz" del backend, en el shape crudo (reservas/tasaConversion, type via alias bookType).
const backendResponse = {
  conversionRate: [
    { bookId: "1", title: "Dune", clicks: 100, reservas: 25, tasaConversion: 0.25 },
  ],
  leaderboard: { rows: [{ user: "maria", bibliokarmas: 10 }] },
  catalogHealth: {
    total: 5,
    prestados: 1,
    disponiblesNuncaReservados: 2,
    disponiblesReservadosAFuturo: 1,
    disponiblesDevueltos: 1,
  },
  averageRatingByBookType: [
    { bookType: "com.BookLibre.domain.CommonStrategy", averageRating: 4.2 },
  ],
  activityFeed: [
    {
      id: "1",
      fecha: "2026-05-30T14:23:00",
      tipoEvento: "LIBRO_NUEVO",
      titulo: "Dune",
      usuario: "admin",
    },
  ],
};

describe("kpiService.getAllMetrics", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("mapea la respuesta del backend al shape del front", async () => {
    mockedQuery.mockResolvedValue(backendResponse);

    const res = await kpiService.getAllMetrics();

    // conversion: reservas -> reservations, tasaConversion -> *100
    expect(res.conversion).toEqual([
      { bookId: "1", title: "Dune", clicks: 100, reservations: 25, conversionRate: 25 },
    ]);
    // leaderboard: se devuelven las rows tal cual
    expect(res.leaderboard).toEqual([{ user: "maria", bibliokarmas: 10 }]);
    // catalog: passthrough
    expect(res.catalog.total).toBe(5);
    // ratings: salen del adminDashboard, con el FQN crudo del backend
    expect(res.ratings).toEqual([
      { bookType: "com.BookLibre.domain.CommonStrategy", averageRating: 4.2 },
    ]);
    expect(res.feed).toHaveLength(1);
  });

  it("convierte la tasa de conversion a porcentaje (x100)", async () => {
    mockedQuery.mockResolvedValue({
      ...backendResponse,
      conversionRate: [
        { bookId: "9", title: "X", clicks: 10, reservas: 1, tasaConversion: 0.375 },
      ],
    });

    const res = await kpiService.getAllMetrics();

    expect(res.conversion[0].conversionRate).toBeCloseTo(37.5);
  });

  it("cae al mock data cuando GraphQL falla", async () => {
    mockedQuery.mockRejectedValue(new Error("network down"));
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    const res = await kpiService.getAllMetrics();

    // los mocks internos tienen 5 conversiones, 5 del leaderboard, 5 del feed y 3 ratings
    expect(res.conversion).toHaveLength(5);
    expect(res.leaderboard).toHaveLength(5);
    expect(res.feed).toHaveLength(5);
    expect(res.ratings).toHaveLength(3);
    expect(warnSpy).toHaveBeenCalled();
  });

  it("llama a graphqlQuery una sola vez", async () => {
    mockedQuery.mockResolvedValue(backendResponse);

    await kpiService.getAllMetrics();

    expect(mockedQuery).toHaveBeenCalledTimes(1);
  });
});
