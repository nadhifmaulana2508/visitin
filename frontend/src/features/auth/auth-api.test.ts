import { afterEach, describe, expect, it, vi } from "vitest"
import { parseUserResponse, syntheticUsers } from "@/features/auth/auth-types"
import { HttpAuthApi } from "@/features/auth/auth-api"

const csrfUrl = "http://localhost:8000/sanctum/csrf-cookie"
const api = new HttpAuthApi({
  apiBaseUrl: "http://localhost:8000/api/v1",
  csrfCookieUrl: csrfUrl,
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.cookie = "XSRF-TOKEN=; Max-Age=0; path=/"
})

describe("Auth v1 HTTP adapter", () => {
  it("accepts generic string IDs from the authenticated user endpoint", () => {
    expect(
      parseUserResponse({
        data: {
          id: "42",
          name: "Pengguna Visitin",
          role: { code: "ao_kredit", label: "AO Kredit" },
        },
      }).id
    ).toBe("42")
  })

  it("loads synthetic users with credentialed, non-cached requests", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: syntheticUsers }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    )
    vi.stubGlobal("fetch", fetchMock)

    const users = await api.listDummyUsers()

    expect(users).toHaveLength(3)
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8000/api/v1/auth/dummy-users",
      expect.objectContaining({
        method: "GET",
        credentials: "include",
        cache: "no-store",
        headers: { Accept: "application/json" },
      })
    )
  })

  it("obtains CSRF first, then posts the selected user ID", async () => {
    document.cookie = "XSRF-TOKEN=csrf%2Btoken; path=/"
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ data: syntheticUsers[0] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        })
      )
    vi.stubGlobal("fetch", fetchMock)

    const user = await api.login("synthetic-ao-kredit")

    expect(user.role.code).toBe("ao_kredit")
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      csrfUrl,
      expect.objectContaining({
        method: "GET",
        credentials: "include",
        cache: "no-store",
      })
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      "http://localhost:8000/api/v1/auth/dummy-login",
      expect.objectContaining({
        method: "POST",
        credentials: "include",
        headers: expect.objectContaining({
          "X-XSRF-TOKEN": "csrf+token",
          Accept: "application/json",
        }),
        body: JSON.stringify({ user_id: "synthetic-ao-kredit" }),
      })
    )
  })

  it("preserves HTTP status and server message for unauthorized sessions", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({ message: "Unauthenticated.", errors: {} }),
          {
            status: 401,
            headers: { "Content-Type": "application/json" },
          }
        )
      )
    )

    await expect(api.me()).rejects.toMatchObject({
      status: 401,
      message: "Unauthenticated.",
    })
  })
})
