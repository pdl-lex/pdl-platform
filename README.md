# LexoTerm: Lexicographic Research App

A React-based web application for German lexicographic research built with [Vite](https://vite.dev/)
and [Mantine UI](https://mantine.dev/). The app is developed as part of the academy project
*New Potentials for German Digital Lexicography*. To learn more about the project, feel free to
browse the German project website at [https://pdl.badw.de](https://pdl.badw.de/das-projekt.html) (in
German).

## Setup

After cloning the repository, run `npm install` to set up the dependencies.

Optionally, for deploying the app, create a file named .env.local in the project root (next to
vite.config.ts) and set the following variables.

```sh
VITE_VM_URL   # host of the production server
VITE_API_URL  # host of the api instance, e.g. http://127.0.0.1:8000
VITE_PAYLOAD_URL  # host of the Payload CMS instance, e.g. https://cms.example.org
VITE_OIDC_AUTHORITY  # OIDC issuer URL, e.g. https://auth.lexoterm.de/application/o/lexoterm/
VITE_OIDC_CLIENT_ID  # client ID of the OIDC application in Authentik
```

## Starting the Development Server

To run the app locally, execute `npm run dev`.

## API Types

The types for API responses in `src/api/schema.d.ts` are generated from the OpenAPI schema of the
[pdl-api](https://github.com/pdl-lex/pdl-api) with
[openapi-typescript](https://openapi-ts.dev/). Don't edit this file by hand. Instead, regenerate it
whenever the API models change:

```sh
npm run generate:api
```

By default, this reads the schema from a locally running API at
`http://127.0.0.1:8000/openapi.json`, so the generated types match whichever pdl-api branch you are
running. To use a different instance, set `OPENAPI_URL`:

```sh
OPENAPI_URL=https://api.lexoterm.de/openapi.json npm run generate:api
```

Commit the regenerated file together with the frontend changes that depend on it.
