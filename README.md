# socis.ca

It's live at https://socisuofg.vercel.app.

The main site: the home page, the team, how to join and the policies.

![The site](docs/screenshot.png)

It's built with Next.js, React and TypeScript, with Prisma and Postgres for the data.

## Run it

The real database and photo storage are only on Vercel, so you need your own Postgres here.

1. Copy `.env.example` to `.env`.
2. Start a database. With Docker:

```bash
docker run --name socis-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=socis -p 5432:5432 -d postgres
```

3. Install, make the tables and start it:

```bash
npm install
npx prisma db push
npm run dev
```

It's on http://localhost:3000. `npm run check` runs the types, the linter and the formatter.

## Where things are

- `src/app`: the pages
- `src/components`: the parts only this site uses
- `src/server`: everything that touches the database, sign-in and photos
- `src/ui`: the design every SOCIS site shares

`src/ui` and most of `src/server` are the same in every SOCIS repo. If you change something there, copy it to the others.

## Good to know

- Every action in `src/server` checks who you are and what you're allowed to do. Do that in new ones too, because hiding a button doesn't stop anybody.

- All the sites share one database, and only the auth.socis.ca repo's build updates its tables. If you edit `prisma/schema.prisma`, edit it in every repo and deploy auth.socis.ca first.
- Admins change the links, like Discord and the exec form, and the policy PDFs on the account site's `/admin`. What the links start as is in `src/ui/siteLinks.ts`.
- The addresses of all the sites are in `src/ui/sites.ts`. Previews use the ones that start with `dev-`, like https://dev-socisuofg.vercel.app.

## License

MIT, see [LICENSE](LICENSE).
