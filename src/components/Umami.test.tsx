import { flush } from "solid-js";
import { expect, test } from "vitest";
import Umami from "~/components/Umami";
import { mount } from "~/test/mount";

const WEBSITE_ID = "0b36fb62-719b-4f65-8474-7101c71d0ea0";

test("adds the Umami tracker in non-production builds", () => {
  mount(() => <Umami />);
  flush();

  const scripts = [...document.head.querySelectorAll("script")];
  const tracker = scripts.find(
    (script) => script.getAttribute("src") === "/p/25a9dba42e0f/t.js",
  );

  expect(tracker).toBeDefined();
  expect(tracker?.hasAttribute("defer")).toBe(true);
  expect(tracker?.getAttribute("data-website-id")).toBe(WEBSITE_ID);
  expect(tracker?.getAttribute("data-domains")).toBe("www.jaroel.nl");
  expect(tracker?.getAttribute("data-performance")).toBe("true");
  expect(tracker?.getAttribute("data-errors")).toBe("true");
  expect(tracker?.getAttribute("data-exclude-hash")).toBe("true");
  expect(tracker?.getAttribute("data-exclude-search")).toBeNull();
  expect(
    scripts.find(
      (script) => script.getAttribute("src") === "/p/25a9dba42e0f/r.js",
    ),
  ).toBeUndefined();
});
