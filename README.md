# Express + MongoDB in Docker Compose

## 1. Project goal

This project demonstrates:

- running an Express app in Docker;
- connecting Express to MongoDB in Docker Compose;
- using `volumes` for live code sync in development.

## 2. Requirements

- Docker Desktop (or Docker Engine + Compose plugin)

Check:

```bash
docker --version
docker compose version
```

## 3. Run the project

From the project root:

```bash
docker compose up --build
```

Alternative (legacy syntax):

```bash
docker-compose up --build
```

## 4. Test the app

Open:

`http://localhost:3000`

Expected result: page with message like:

`Hello from Express in Docker! MongoDB status: connected ...`

## 5. Test auto reload (volumes)

1. Open `app.js`
2. Change response text in route `/`
3. Save file
4. Refresh browser

Expected: changes appear without rebuilding image or manually restarting containers.

## 6. Environment variable for DB

`MONGODB_URI` is set in `docker-compose.yml`:

`mongodb://mongo:27017/home_work_68`

`mongo` is the Docker Compose service name.

## 7. Stop containers

```bash
docker compose down
```

To remove volumes too:

```bash
docker compose down -v
```

## 8. Files for this homework

- `Dockerfile`
- `docker-compose.yml`
- `app.js`
- `package.json`
- `README.md`

## 9. What to submit to LMS

- link to GitHub repository;
- screenshots proving:
  - running containers (`docker compose up`);
  - app works at `http://localhost:3000`;
  - code change reflected automatically (hot reload).
