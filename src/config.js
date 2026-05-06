export function getRequiredConfig() {
  const required = ["NODE_ENV", "APP_REGION", "PAYMENT_API_KEY", "DATABASE_URL"];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing required configuration: ${missing.join(", ")}`);
  }

  return {
    nodeEnv: process.env.NODE_ENV,
    appRegion: process.env.APP_REGION,
    paymentApiKey: process.env.PAYMENT_API_KEY,
    databaseUrl: process.env.DATABASE_URL
  };
}
