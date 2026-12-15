import { Script } from "@solidjs/meta";

const WEBSITE_ID = "0b36fb62-719b-4f65-8474-7101c71d0ea0";

export default function Umami() {
  return (
    <>
      <Script
        src="https://umami.jaroel.nl/script.js"
        defer
        data-website-id={WEBSITE_ID}
        data-domains="www.jaroel.nl"
        data-performance="true"
        data-errors="true"
        data-exclude-hash="true"
      />
      {import.meta.env.PROD && (
        <Script
          src="https://umami.jaroel.nl/recorder.js"
          defer
          data-website-id={WEBSITE_ID}
        />
      )}
    </>
  );
}
