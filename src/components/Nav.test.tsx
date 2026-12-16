import { flush } from "solid-js";
import { expect, test, vi } from "vitest";
import App from "~/app";
import { mount } from "~/test/mount";

const homeLink = () =>
  document.querySelector<HTMLAnchorElement>('nav a[href="/"]');

async function renderAt(path: string) {
  window.history.pushState({}, "", path);
  mount(() => <App />);
  await vi.waitFor(() => {
    flush();
    expect(homeLink()).not.toBeNull();
  });
  return homeLink()!;
}

test("home link is active on /", async () => {
  const link = await renderAt("/");
  expect(link.hasAttribute("data-active")).toBe(true);
  expect(link.getAttribute("aria-current")).toBe("page");
});

test("home link is inactive on /secret", async () => {
  const link = await renderAt("/secret");
  expect(link.hasAttribute("data-active")).toBe(false);
  expect(link.hasAttribute("aria-current")).toBe(false);
});

test("secret link is shown and active on /secret", async () => {
  await renderAt("/secret");
  const link = document.querySelector<HTMLAnchorElement>(
    'nav a[href="/secret"]',
  );
  expect(link?.textContent).toBe("Secret!");
  expect(link?.hasAttribute("data-active")).toBe(true);
  expect(link?.getAttribute("aria-current")).toBe("page");
});
