import Counter from "~/components/Counter";

export default function Home() {
  return (
    <main class="mx-auto flex flex-col items-center gap-8 p-4 text-center">
      <h1 class="mt-8 text-6xl font-thin text-sky-700 uppercase">
        Roel Bruggink
      </h1>
      <Counter />
      <p>Web developer based in Arnhem.</p>
      <ul class="list-outside list-disc text-left">
        <li>
          Profile @
          <a
            href="https://github.com/jaroel"
            title="Roel Bruggink's Github profile"
            class="hover:underline"
          >
            github.com
          </a>
        </li>
        <li>
          Profile @
          <a
            href="https://mastodon.nl/@jaroel"
            title="Roel Bruggink's Mastodon profile"
            class="hover:underline"
          >
            mastodon.nl
          </a>
        </li>
        <li>
          <a
            href="/resume"
            title="Roel Bruggink's Resumé"
            class="hover:underline"
          >
            Resumé
          </a>
        </li>
        <li>
          <a
            href="/"
            title="Roel Bruggink's website - you're on it."
            class="hover:underline"
          >
            Website
          </a>
        </li>
      </ul>

      <table class="border-separate border-spacing-x-4 border-spacing-y-1 text-left">
        <tbody>
          <tr>
            <th scope="row">IBAN</th>
            <td>NL36RABO0317849298</td>
          </tr>
          <tr>
            <th scope="row">VAT/BTW-id</th>
            <td>NL001865459B90</td>
          </tr>
          <tr>
            <th scope="row">COC/KvK</th>
            <td>68363427</td>
          </tr>
          <tr>
            <th scope="row">email</th>
            <td>roel@jaroel.nl</td>
          </tr>
        </tbody>
      </table>
    </main>
  );
}
