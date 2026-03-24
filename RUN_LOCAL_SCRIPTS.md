# Run the scripts locally

Run these in order from the project root.

```bash
docker compose -f infra/docker/docker-compose.yml up -d
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev:api
npm run dev:web
```

Open:
- Web: http://localhost:3000
- API: http://localhost:3001/api
