<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# POKEDEX API

## Running on development

1.  Clone the repository
2.  Run `pnpm install` to install the dependencies
3.  Install nest CLI globally `npm install -g @nestjs/cli`
4.  Run db `docker-compose up -d`
5.  Run `pnpm start:dev` to start the development server
6.  Send to seed the database

```
GET: http://localhost:3000/api/v2/seed
```

## Tech Stack

- NestJS
- MongoDB
- Docker
