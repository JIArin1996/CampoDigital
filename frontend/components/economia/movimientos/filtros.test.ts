import { describe, expect, it } from "vitest"
import { ejercicioDe, escribirFiltros, leerFiltros, rangoDe } from "./filtros"

describe("período de los movimientos", () => {
  it("sin período en la URL es el ejercicio en curso (julio a junio)", () => {
    expect(leerFiltros(new URLSearchParams(), new Date(2026, 11, 10)).periodo).toEqual({ tipo: "ejercicio", ejercicio: 2026 })
    expect(leerFiltros(new URLSearchParams(), new Date(2026, 5, 30)).periodo).toEqual({ tipo: "ejercicio", ejercicio: 2025 })
    expect(leerFiltros(new URLSearchParams(), new Date(2026, 6, 1)).periodo).toEqual({ tipo: "ejercicio", ejercicio: 2026 })
  })

  it("el ejercicio va del 1/7 al 30/6", () => {
    expect(rangoDe({ tipo: "ejercicio", ejercicio: 2025 })).toEqual({ desde: "2025-07-01", hasta: "2026-06-30" })
  })

  it("el ejercicio de una fecha", () => {
    expect(ejercicioDe("2026-06-30")).toBe(2025)
    expect(ejercicioDe("2026-07-01")).toBe(2026)
  })

  it("ida y vuelta por la URL", () => {
    const url = escribirFiltros(new URLSearchParams("pestana=movimientos"), leerFiltros(new URLSearchParams("periodo=ejercicio&ejercicio=2024")))
    expect(new URLSearchParams(url).get("ejercicio")).toBe("2024")
    expect(leerFiltros(new URLSearchParams(url)).periodo).toEqual({ tipo: "ejercicio", ejercicio: 2024 })
    // Los demás períodos siguen funcionando
    expect(leerFiltros(new URLSearchParams("periodo=mes&mes=2026-10")).periodo).toEqual({ tipo: "mes", mes: "2026-10" })
  })
})
