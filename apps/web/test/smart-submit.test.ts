import { DEFAULT_SEARCH_QUERY, type SearchQuery } from "@easyjobs/contract";
import { describe, expect, it } from "vitest";
import { normalizeWhere, smartSubmit } from "@/lib/smart-submit";

describe("normalizeWhere", () => {
  it.each([
    ["India", { country: ["IN"] }],
    ["  usa ", { country: ["US"] }],
    ["UK", { country: ["GB"] }],
    ["england", { country: ["GB"] }],
    ["bharat", { country: ["IN"] }],
    ["India,", { country: ["IN"] }],
    ["de", { country: ["DE"] }],
    ["bangalore", { location: ["Bengaluru"] }],
    ["Bengaluru, IN", { location: ["Bengaluru"] }],
    ["New York", { location: ["New York"] }],
    ["Delhi", { location: ["Delhi"] }],
    ["karnataka", { state: ["Karnataka"] }],
    ["Karnataka, India", { state: ["Karnataka"] }],
    ["California", { state: ["California"] }],
    ["remote", { location: ["Remote"] }],
    ["WFH", { location: ["Remote"] }],
    ["Atlantis", { location: ["Atlantis"] }],
  ])("%s → %o", (input, expected) => {
    expect(normalizeWhere(input)).toEqual(expected);
  });

  it("returns null for an empty box", () => {
    expect(normalizeWhere("")).toBeNull();
    expect(normalizeWhere("   ")).toBeNull();
  });
});

describe("smartSubmit", () => {
  it("parses country/state/city tokens out of the what box", () => {
    const r = smartSubmit(DEFAULT_SEARCH_QUERY, "data analyst in india", "", []);
    expect(r.next.q).toBe("data analyst");
    expect(r.next.country).toEqual(["IN"]);
    expect(r.next.location).toBeUndefined();
    expect(r.next.state).toBeUndefined();
    expect(r.next.page).toBe(1);
    expect(r.tokens.map((t) => t.label)).toEqual(["India"]);

    const k = smartSubmit(DEFAULT_SEARCH_QUERY, "software engineer in karnataka", "", []);
    expect(k.next).toMatchObject({ q: "software engineer", state: ["Karnataka"] });
    expect(k.tokens.map((t) => t.label)).toEqual(["Karnataka"]);
  });

  it("treats the where box as authoritative for the place", () => {
    const r = smartSubmit(DEFAULT_SEARCH_QUERY, "react developer", "India", []);
    expect(r.next).toMatchObject({ q: "react developer", country: ["IN"] });
    expect(r.next.location).toBeUndefined();

    const s = smartSubmit(DEFAULT_SEARCH_QUERY, "react developer", "Karnataka", []);
    expect(s.next).toMatchObject({ q: "react developer", state: ["Karnataka"] });

    const both = smartSubmit(DEFAULT_SEARCH_QUERY, "react developer in bangalore", "India", []);
    expect(both.next).toMatchObject({ q: "react developer", location: ["Bengaluru"], country: ["IN"] });
  });

  it("leaves place filters untouched when where was not edited (null)", () => {
    const base: SearchQuery = { ...DEFAULT_SEARCH_QUERY, location: ["Pune"], country: ["IN"], state: ["Maharashtra"], page: 3 };
    const r = smartSubmit(base, "react intern", null, []);
    expect(r.next).toMatchObject({ q: "react", level: ["intern"], location: ["Pune"], country: ["IN"], state: ["Maharashtra"], page: 1 });
  });

  it("an edited-but-empty where box clears the old place unless the what text has one", () => {
    const base: SearchQuery = { ...DEFAULT_SEARCH_QUERY, location: ["Pune"], country: ["IN"] };
    const cleared = smartSubmit(base, "react", "", []);
    expect(cleared.next).toMatchObject({ q: "react" });
    expect(cleared.next.location).toBeUndefined();
    expect(cleared.next.country).toBeUndefined();
    const kept = smartSubmit(base, "react in bangalore", "", []);
    expect(kept.next).toMatchObject({ q: "react", location: ["Bengaluru"] });
    expect(kept.next.country).toBeUndefined();
  });
});
