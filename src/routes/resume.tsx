import { Meta, Title } from "@solidjs/meta";

export default function Resume() {
  const webYears = new Date().getFullYear() - 2004;
  const python_years = new Date().getFullYear() - 2008;
  return (
    <main class="mx-auto flex flex-col items-center gap-4 p-6 text-left md:w-3xl">
      <Title>Resumé - jaroel.nl</Title>
      <Meta
        name="description"
        content="Resumé of Roel Bruggink, Python web software developer based in Arnhem."
      />
      <h1 class="mt-8 text-6xl font-thin text-sky-700 uppercase">
        Roel Bruggink
      </h1>
      <p class="mt-8">
        Python web software developer with {webYears}+ years experience in
        closed and open source web application development
      </p>
      <h2 class="text-2xl text-black">Skills</h2>
      <table class="border-separate border-spacing-x-4 border-spacing-y-1 text-left">
        <tbody>
          <tr class="align-text-top">
            <th scope="row">Web</th>
            <td>{webYears}+ years</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">Python</th>
            <td>
              {python_years}+ years; Plone, Django, Pyramid, Flask, Zope, Grok
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">Frontend</th>
            <td>Typescript, Javascript, React, SolidJS, Angular</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">Backend</th>
            <td>Python, Typescript</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">Project management style</th>
            <td>Scrum; agile; fixed-price, scope and/or time</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">Language</th>
            <td>Dutch (native), English (full professional)</td>
          </tr>
        </tbody>
      </table>
      <p class="text-gray-600">
        Able to step in into most web projects using mainstream software stacks.
      </p>

      <h2 class="text-2xl text-black">Project history</h2>

      <table class="border-separate border-spacing-x-4 border-spacing-y-1 text-left">
        <thead>
          <tr>
            <th scope="col">When</th>
            <th scope="col">Where</th>
          </tr>
        </thead>
        <tbody>
          <tr class="align-text-top">
            <th scope="row">2025-2026</th>
            <td>Lab Digital</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Diverse set of web applications ranging from simple content sites
              to e-commerce shops with multiple mobile apps as frontends.
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2024-2025</th>
            <td>Sky Medical Group (via Vicktor)</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Python / Django RIS application. MRI scan data transformation.
              TWIIN network connector.
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2023</th>
            <td>Kitconcept</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">Plone web projects</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2023</th>
            <td>PNZ-Produkte GmbH</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">Plone web project</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2019-2023</th>
            <td>Minddistrict (NL/DE/EN)</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Developed in and lead one of the product teams. Product teams had
              backend devs, frontend devs, UX expert, QA expert, mobile devs. We
              built software for mental healthcare, privacy and security needed
              more attention then usual. The tech stack used server driven UI to
              allow web, Android and iOS apps work more alike and share more
              logic. Contributed in Leadership sessions for the whole Product
              circle where we provided feedback on and for others in a
              leadership position.
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2020</th>
            <td>Four Digits</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">Plone intranet hosted on Windows with SSO</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2018-2020</th>
            <td>Highbiza</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              SAAS Webshop - fully managed but customizable webshops which have
              all dependencies explicitly controlled.
              Django/Wagtail/PostgreSQL/Varnish/Elastic search
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2017-2019</th>
            <td>Kitconcept (Germany/Switzerland/India)</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Plone based Enterprise social intranet; backend coding + reviewing
              frontend Angular (1) code + guiding new developers.
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2017-2019</th>
            <td>Lab Digital (Utrecht, NL)</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">Multiple Wagtail based projects</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2017-2019</th>
            <td>Lukkien (Ede, NL)</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Multiple Django, Django-Oscar and/or Wagtail projects
            </td>
          </tr>

          <tr class="align-text-top">
            <th scope="row">2008-2017</th>
            <td>Four Digits</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Worked as part of a team or solo on a wide variety of web
              applications. Small to midsize public websites; frontend theming
              as well as backend programming. Mission critical portals and
              intranets; theming, backend, workflows, API integration. Data
              migrations from SQL to NoSQL. Real time bidding using Web sockets.
              Designed and implemented HTTP/JSON API endpoints.
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2008-2017</th>
            <td>Lukkien (via Four Digits)</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Worked as part of a team on cross media projects. Designed and
              implemented HTTP/JSON API endpoints. Theming
            </td>
          </tr>

          <tr class="align-text-top">
            <th scope="row">2008-2017</th>
            <td>Avira (via Four Digits)</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Worked as part of an international team. On-site in Germany,
              remote in Arnhem (NL). Frontend; obviel JS (react like), HTML,
              CSS, websockets. Backend; async Python using Tornado.
            </td>
          </tr>

          <tr class="align-text-top">
            <th scope="row">2004-2008</th>
            <td>A&M ImpacT Internetdiensten</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              Public facing websites, frontend theming, PHP/MySQL backend.
              Mission critical portals; theming, backend, workflows, API
              integration.
            </td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-2xl text-black">Community work</h2>
      <table class="border-separate border-spacing-x-4 border-spacing-y-1 text-left">
        <tbody>
          <tr class="align-text-top">
            <th scope="row">2026</th>
            <td>
              <a
                href="https://responsive-image.dev"
                target="_blank"
                title="ResponsiveImage: The multi-framework JavaScript library for responsive images."
              >
                ResponsiveImage
              </a>
            </td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              ResponsiveImage: The multi-framework JavaScript library for
              responsive images.
              <ul class="list-inside list-disc text-left">
                <li>SolidJS v1/v2 support</li>
                <li>General improvements across all framework packages</li>
              </ul>
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2016 - 2025</th>
            <td>Wagtail CMS</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              <ul class="list-inside list-disc text-left">
                <li>Contributor</li>
                <li>Attended multiple sprints</li>
              </ul>
            </td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2008 - 2024</th>
            <td>Plone CMS</td>
          </tr>
          <tr class="align-text-top">
            <td colspan="2">
              <ul class="list-inside list-disc text-left">
                <li>
                  Core developer for the Plone CMS project; development,
                  discussions, improvement proposals
                </li>
                <li>
                  Framework team member; review and accept Plone improvement
                  proposals.
                </li>
                <li>Organized multiple development sprints</li>
                <li>Attended many development sprints</li>
                <li>
                  Part of the driving group behind the Plone REST API and Plone
                  React-based UI
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-2xl text-black">Education</h2>
      <table class="border-separate border-spacing-x-4 border-spacing-y-1 text-left">
        <tbody>
          <tr class="align-text-top">
            <th scope="row">2013</th>
            <td>PRINCE2 Practitioner License P2R/NLPB178251</td>
          </tr>
          <tr class="align-text-top">
            <th scope="row">2006</th>
            <td>
              Bachelor of ICT Hogeschool van Arnhem en Nijmegen (HAN University
              of Applied Sciences)
            </td>
          </tr>
        </tbody>
      </table>
    </main>
  );
}
