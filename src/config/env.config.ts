export function envConfig() {
  return {
    environment: process.env.NODE_ENV || 'development',
    port: process.env.PORT || 3000,
    databaseUrl: process.env.DATABASE_URL,
    seedUrl: process.env.SEED_URL,
  };
}
