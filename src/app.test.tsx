import { flush } from "solid-js";
import { expect, test, vi } from "vitest";
import App from "~/app";
import { mount } from "~/test/mount";

test("app renders a single root element around nav and route content", async () => {
  const container = mount(() => <App />);

  await vi.waitFor(() => {
    flush();
    expect(container.querySelector("main")).not.toBeNull();
  });

  expect(container.children).toHaveLength(1);
  const root = container.firstElementChild;
  expect(root?.tagName).toBe("DIV");
  expect(root?.querySelector("nav")).not.toBeNull();
  expect(root?.querySelector("main")).not.toBeNull();
});
