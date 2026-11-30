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

List responses include summary fields only. The detail endpoint returns experience, featured projects, and contact links. Seed profiles intentionally use role labels and clearly marked sample copy until the team supplies approved names, biographies, projects, and contact details.

## Project status

The UI and API have been implemented from `docs/`. Replace the sample profile copy and contact information before launch, then verify the full flow on desktop and mobile.

