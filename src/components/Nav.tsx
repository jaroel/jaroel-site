import { useLocation } from "@solidjs/router";
import { Show, useContext } from "solid-js";
import { CounterContext } from "~/counter-state";

const item = "mx-1.5 sm:mx-6";
const link =
  "block border-b-2 border-transparent hover:border-sky-300 data-active:border-sky-300";

export default function Nav() {
  const { count } = useContext(CounterContext);
  const location = useLocation();

  return (
    <nav class="bg-sky-800">
      <ul class="mx-auto flex max-w-3xl items-center p-3 text-gray-200">
        <li class={item}>
          <a href="/" class={link}>
            Home
          </a>
        </li>
        <Show when={count() === 6 || location.pathname === "/secret"}>
          <li class={item}>
            <a href="/secret" class={link}>
              Secret!
            </a>
          </li>
        </Show>
      </ul>
    </nav>
  );
}
