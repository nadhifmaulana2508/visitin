import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { cleanup, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import App from "@/App"
import { ThemeProvider } from "@/components/theme-provider"
import {
  AUTH_SESSION_MARKER_KEY,
  MOCK_AUTH_USER_KEY,
  AuthApiError,
  syntheticUsers,
  type AuthApi,
} from "@/features/auth/auth-types"

function renderApp(path = "/", authApi?: AuthApi) {
  window.history.replaceState(null, "", path)
  return render(
    <ThemeProvider storageKey="visitin-test-theme">
      <App authApi={authApi} />
    </ThemeProvider>
  )
}

function setMockSession(userId: string, expiredMarker = false) {
  sessionStorage.setItem(MOCK_AUTH_USER_KEY, userId)
  if (expiredMarker) sessionStorage.setItem(AUTH_SESSION_MARKER_KEY, "true")
}

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn().mockReturnValue(false)
  Element.prototype.setPointerCapture = vi.fn()
  Element.prototype.releasePointerCapture = vi.fn()
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
  localStorage.clear()
  sessionStorage.clear()
})

afterEach(() => {
  cleanup()
  window.history.replaceState(null, "", "/")
  document.documentElement.classList.remove("dark", "light")
})

describe("authentication and role navigation", () => {
  it("shows the development-only component showcase in the shared mobile shell", () => {
    renderApp("/__dev/components")

    expect(screen.getByRole("link", { name: "Visitin" })).toBeTruthy()
    const navigation = screen.getByRole("navigation", {
      name: "Navigasi utama",
    })
    expect(within(navigation).getAllByRole("link")).toHaveLength(5)
    expect(screen.getByTestId("component-showcase")).toBeTruthy()
  })

  it.each([
    {
      name: "AO Kredit",
      id: "synthetic-ao-kredit",
      visible: ["Beranda", "Tugas", "Prospek", "Kelolaan", "Lainnya"],
      hidden: ["Kunjungan", "Produk", "Akses"],
    },
    {
      name: "AO Remedial",
      id: "synthetic-ao-remedial",
      visible: ["Beranda", "Tugas", "Kunjungan", "Kelolaan", "Lainnya"],
      hidden: ["Prospek", "Produk", "Akses"],
    },
    {
      name: "Administrator",
      id: "synthetic-administrator",
      visible: ["Beranda", "Produk", "Akses", "Integrasi", "Lainnya"],
      hidden: ["Prospek", "Kunjungan", "Tugas"],
    },
  ])(
    "renders the $name navigation from the authenticated role",
    async ({ id, visible, hidden }) => {
      setMockSession(id)
      renderApp()

      const navigation = await screen.findByRole("navigation", {
        name: "Navigasi utama",
      })
      for (const label of visible)
        expect(
          within(navigation).getByRole("link", { name: label })
        ).toBeTruthy()
      for (const label of hidden)
        expect(
          within(navigation).queryByRole("link", { name: label })
        ).toBeNull()
    }
  )

  it("lets a developer select a synthetic user and logs in", async () => {
    const user = userEvent.setup()
    renderApp("/login")

    await user.click(
      await screen.findByRole("combobox", { name: "Pengguna uji" })
    )
    await user.click(screen.getByRole("option", { name: /Demo AO Remedial/ }))
    await user.click(
      screen.getByRole("button", { name: "Masuk sebagai pengguna uji" })
    )

    expect(
      await screen.findByRole("heading", { name: "Ruang kerja Visitin" })
    ).toBeTruthy()
    expect(await screen.findByText("Demo AO Remedial")).toBeTruthy()
    expect(sessionStorage.getItem(AUTH_SESSION_MARKER_KEY)).toBe("true")
  })

  it("protects profile routes and redirects signed-out users to login", async () => {
    renderApp("/profile")

    expect(
      await screen.findByRole("heading", { name: "Masuk ke Visitin" })
    ).toBeTruthy()
    expect(screen.queryByRole("heading", { name: "Profil" })).toBeNull()
  })

  it("restores the authenticated UI from the API session after a refresh", async () => {
    sessionStorage.setItem(AUTH_SESSION_MARKER_KEY, "true")
    const api: AuthApi = {
      listDummyUsers: async () => [],
      login: async () => syntheticUsers[1],
      me: vi.fn().mockResolvedValue(syntheticUsers[1]),
      logout: async () => {},
    }
    renderApp("/", api)

    expect(
      await screen.findByRole("navigation", { name: "Navigasi utama" })
    ).toBeTruthy()
    expect(await screen.findByText("Demo AO Remedial")).toBeTruthy()
    expect(api.me).toHaveBeenCalledOnce()
  })

  it("shows an unauthorized state when a role opens another role's route", async () => {
    setMockSession("synthetic-ao-kredit")
    renderApp("/admin/access")

    expect(
      await screen.findByRole("heading", {
        name: "Akses tidak tersedia",
        level: 1,
      })
    ).toBeTruthy()
    expect(screen.getByText(/Peran Anda tidak memiliki akses/)).toBeTruthy()
  })

  it("shows profile details and ends the session on logout", async () => {
    const user = userEvent.setup()
    setMockSession("synthetic-administrator")
    renderApp("/profile")

    expect(await screen.findByText("Demo Administrator")).toBeTruthy()
    expect(screen.getByText("Administrator", { selector: "span" })).toBeTruthy()
    await user.click(screen.getByRole("button", { name: "Logout" }))

    expect(
      await screen.findByRole("heading", { name: "Masuk ke Visitin" })
    ).toBeTruthy()
    expect(sessionStorage.getItem(MOCK_AUTH_USER_KEY)).toBeNull()
  })

  it("explains an expired session and returns to login", async () => {
    const user = userEvent.setup()
    sessionStorage.setItem(AUTH_SESSION_MARKER_KEY, "true")
    renderApp("/profile")

    expect(
      await screen.findByRole("heading", { name: "Sesi berakhir" })
    ).toBeTruthy()
    await user.click(screen.getByRole("button", { name: "Masuk kembali" }))
    expect(
      await screen.findByRole("heading", { name: "Masuk ke Visitin" })
    ).toBeTruthy()
  })

  it("shows an auth service error with a retry action", async () => {
    const failedApi: AuthApi = {
      listDummyUsers: async () => [],
      login: async () => {
        throw new Error("Login error")
      },
      me: async () => {
        throw new Error("Layanan sesi tidak tersedia.")
      },
      logout: async () => {},
    }
    const user = userEvent.setup()
    renderApp("/", failedApi)

    expect(await screen.findByRole("alert")).toBeTruthy()
    expect(screen.getByText("Layanan sesi tidak tersedia.")).toBeTruthy()
    await user.click(screen.getByRole("button", { name: "Coba lagi" }))
    expect(await screen.findByText("Layanan sesi tidak tersedia.")).toBeTruthy()
  })

  it("shows an unauthorized session state when the API returns 403", async () => {
    const unauthorizedApi: AuthApi = {
      listDummyUsers: async () => [],
      login: async () => {
        throw new Error("Login error")
      },
      me: async () => {
        throw new AuthApiError(403, "Forbidden.")
      },
      logout: vi.fn().mockResolvedValue(undefined),
    }
    const user = userEvent.setup()
    renderApp("/profile", unauthorizedApi)

    expect(
      await screen.findByRole("heading", {
        name: "Akses akun tidak tersedia",
      })
    ).toBeTruthy()
    await user.click(screen.getByRole("button", { name: "Keluar ke login" }))
    expect(
      await screen.findByRole("heading", { name: "Masuk ke Visitin" })
    ).toBeTruthy()
    expect(unauthorizedApi.logout).toHaveBeenCalledOnce()
  })
})

describe("shared V01 visual and interaction patterns", () => {
  it("applies a selected theme", async () => {
    const user = userEvent.setup()
    renderApp("/__dev/components")

    const themeSelect = screen.getByRole("combobox", { name: "Tema tampilan" })
    themeSelect.focus()
    await user.keyboard("{Enter}g{Enter}")

    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(localStorage.getItem("visitin-test-theme")).toBe("dark")
  })

  it("opens and dismisses the mobile filter sheet with Escape", async () => {
    const user = userEvent.setup()
    renderApp("/__dev/components")

    await user.click(screen.getByRole("button", { name: "Buka filter" }))
    expect(screen.getByRole("dialog", { name: "Filter daftar" })).toBeTruthy()

    await user.keyboard("{Escape}")
    expect(screen.queryByRole("dialog", { name: "Filter daftar" })).toBeNull()
  })

  it("closes the confirmation dialog after its action", async () => {
    const user = userEvent.setup()
    renderApp("/__dev/components")

    await user.click(screen.getByRole("button", { name: "Buka dialog" }))
    expect(screen.getByRole("dialog", { name: "Contoh dialog" })).toBeTruthy()

    await user.click(screen.getByRole("button", { name: "Mengerti" }))
    expect(screen.queryByRole("dialog", { name: "Contoh dialog" })).toBeNull()
  })

  it("shows the configured IDR format as a labelled example", () => {
    renderApp("/__dev/components")

    expect(
      screen.getByText("Pratinjau formatter mata uang, bukan data operasional.")
    ).toBeTruthy()
    expect(screen.getByText(/Rp.*12\.500\.000/)).toBeTruthy()
  })
})
