import { Meta, Title } from "@solidjs/meta";
import { createSignal, Show } from "solid-js";
import { ResponsiveImage } from "@responsive-image/solid";
import egg02 from "~/assets/egg02.png?w=400;800&responsive";

export default function Secret() {
  const [unlocked, setUnlocked] = createSignal(false);

  return (
    <main class="mx-auto p-4 text-center">
      <Title>Say, here's an interesting one:</Title>
      <Meta name="description" content="A hidden page on jaroel.nl." />
      <h1 class="my-16 text-6xl font-thin text-sky-700 uppercase">
        Secret page!
      </h1>
      <label for="password" class="my-4 block">
        What's the password?
      </label>
      <input
        id="password"
        onInput={(e) => {
          setUnlocked(e.currentTarget.value.trim() === "Ken sent me.");
        }}
        class="rounded border border-gray-400 px-3 py-2 focus:border-sky-700"
        type="password"
      />

      <p class="my-8">
        <a href="/" class="text-sky-700 hover:underline">
          Home
        </a>
        {" - "}
        <span>Secret page</span>
      </p>

      <Show when={unlocked()}>
        <ResponsiveImage
          src={egg02}
          class="mx-auto w-full max-w-[800px]"
          alt="A screenshot with text 'Perhaps you need to purchase a copy of Leisure Suit Larry'"
        />
      </Show>
    </main>
  );
}
