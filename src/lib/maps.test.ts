import { expect, test } from "vitest";
import { directionsUrl } from "./maps";

test("adres od użytkownika nie dopisze do linku własnych parametrów", () => {
  const url = new URL(directionsUrl({ name: "Hala A&B #1", address: "ul. Reymonta 22?x=1", city: "Kraków" }));
  expect(url.origin + url.pathname).toBe("https://www.google.com/maps/dir/");
  expect([...url.searchParams.keys()]).toEqual(["api", "destination"]);
  expect(url.searchParams.get("destination")).toBe("Hala A&B #1, ul. Reymonta 22?x=1, Kraków");
});

test("obiekt bez nazwy: sam adres", () => {
  const url = new URL(directionsUrl({ name: null, address: "ul. Reymonta 22", city: "Kraków" }));
  expect(url.searchParams.get("destination")).toBe("ul. Reymonta 22, Kraków");
});
