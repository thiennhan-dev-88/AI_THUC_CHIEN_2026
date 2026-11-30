# AI Thực Chiến — Team introduction website

Next.js App Router MVP for the team introduction website. It includes a Zod member contract, a repository-backed four-role seed dataset, list/filter and detail API routes, and a responsive Vietnamese landing page.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## API

- `GET /api/members?role=ALL|PM|BA|FE|BE`
- `GET /api/members/:id`

List responses include summary fields only. The detail endpoint returns experience, featured projects, and contact links. The four role profiles are clearly marked sample content based on the GitHub Project backlog; replace them with approved biographies before launch.

The shared team contact is `thien.nhan.tran.0808@gmail.com` and is shown as a `mailto:` link on the site. Individual contact links are intentionally left empty until provided.

## Project status

The UI and API are being implemented from `docs/`. Replace all sample profile copy before launch, then verify the full flow on desktop and mobile.

