# DiamondLeague Monorepo v2

Updated starter monorepo for DiamondLeague.

## Added in this version

- Southern Zone and Northern Zone league structure
- Top 4 teams from each zone qualify for the Top 8 tournament
- Top 8 winner becomes league champion
- Easter Tournament for Men and Ladies
- Selebi Phikwe Extravaganza starting July 16, running 5 days to July 20
- Independence Tournament on September 30
- 8 teams qualify for each tournament through eliminations for Men and Ladies
- Upgrade ads to drive player card purchases
- Revised team list by zone

## Quick start

1. Copy `infra/env/example.env` to:
   - `apps/api/.env`
   - `apps/web/.env.local`
   - `packages/database/.env`

2. Start local services

```bash
docker compose -f infra/docker/docker-compose.yml up -d
```

3. Install dependencies

```bash
npm install
```

4. Generate Prisma client and push schema

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

5. Start backend

```bash
npm run dev:api
```

6. Start frontend in another terminal

```bash
npm run dev:web
```

## Demo login

- Email: admin@diamondleague.app
- Password: password123

## Note on scripts

This archive contains the full updated code. I also added a run log file in the archive showing the exact scripts to execute locally. Full npm and docker execution still needs your local machine because package install and containers are not available inside this generation environment.
