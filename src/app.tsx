import { Meta, Title } from "@solidjs/meta";
import { pageRoutes } from "virtual:file-routes";
import { createRouter, useIsRouting } from "@solidjs/router";
import { fileRoutes } from "@solidjs/router/fs";
import { Errored, Loading, Show } from "solid-js";
import Nav from "~/components/Nav";
import { CounterContext, createCounter } from "~/counter-state";
import "./app.css";

const Router = createRouter({ routes: fileRoutes(pageRoutes) });

export default function App() {
  const counter = createCounter();

  return (
    <Router>
      {(props) => {
        const isRouting = useIsRouting();
        return (
          <>
            <Title>jaroel.nl</Title>
            <Meta
              name="description"
              content="jaroel.nl - web things and that kind of stuff"
            />
            <CounterContext value={counter}>
              <div class="contents" aria-busy={isRouting() ? "true" : "false"}>
                <Show when={isRouting()}>
                  <div
                    role="status"
                    aria-live="polite"
                    class="fixed inset-x-0 top-0 z-50 h-1 animate-pulse bg-sky-500"
                  >
                    <span class="sr-only">Loading…</span>
                  </div>
                </Show>
                <Nav />
                <Loading fallback={<main>Loading…</main>}>
                  <Errored fallback={() => <main>Something went wrong.</main>}>
                    {props.children}
                  </Errored>
                </Loading>
              </div>
            </CounterContext>
          </>
        );
      }}
    </Router>
  );
}
