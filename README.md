# Allegedly records room

The admin panel for [Allegedly](https://github.com/RaphaelWright/allegedly): site numbers, reports, stories, accounts and a log of what admins did.

It holds no data and makes no decisions. Every page calls `/v1/admin` on the Allegedly API, which checks on each request that the person is an admin.

## Run locally

1. In the allegedly repository, apply its migrations to a development database and start the API on port 3001.
2. Here, run `npm ci`, copy `.env.example` to `.env.local` and fill it in.
3. In the WorkOS dashboard, add `http://localhost:3002/callback` under Redirects.
4. Run `npm run dev` and open http://localhost:3002.
5. Sign in. The panel turns you away and shows your ID. Put it in `ADMIN_SUBJECTS` in the API's `.env` and restart the API.

## Who gets in

`ADMIN_SUBJECTS` on the API is the whole list: WorkOS user IDs, separated by commas. Take someone off it and restart the API to remove them. IDs differ between WorkOS environments.

## Handling a report

1. Reports are sorted with the urgent ones first, then the oldest.
2. Opening the story asks what you are checking and saves it to the log with your name.
3. Take the story down or suspend the account if it breaks the [house rules](https://github.com/RaphaelWright/allegedly/blob/main/src/app/%28legal%29/terms/page.tsx). The person reads the message you write, so never mention a report. Both can be undone.
4. Reply to the reporter if they left an address, then close the report. Closing erases the address.

If a report says a story sexualises someone under 18 and it looks real, take it down before opening it and get legal advice. Viewing or copying it may be illegal, and you may have to tell the authorities.

## Deploy

It is set up for Cloudflare Workers, like the main app. `npm run deploy` publishes it as `allegedly-admin`.

- Set the names in `.env.example` as secrets on the Worker, and `NEXT_PUBLIC_WORKOS_REDIRECT_URI` as a build variable too. `API_BASE_URL`, the client ID and the API key must belong to the same environment.
- Add the deployed `/callback` address in WorkOS.
- Set `ADMIN_URL` on the main web app, so report emails link here.
- Consider putting Cloudflare Access in front of it as a second lock.

## Code

- `src/lib/api.ts` calls the API. `src/lib/contracts.ts` describes its answers and must change together with `apps/api/src/admin.ts` in the main repository.
- `src/lib/actions.ts` holds every change an admin can make.
- `src/components/OpenStory.tsx` asks for a reason, then shows what a story says.

Run `npm run typecheck`, `npm run lint` and `npm run build:next` before pushing. The rules are tested in the main repository, in `apps/api/test/admin.test.mjs`.
