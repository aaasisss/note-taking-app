import dotenv from "dotenv";

dotenv.config();

interface Config {
  PORT: number;
  ENVIRONMENT: string;
  DB_URL: string;
}

const config: Config = {
  PORT: Number(process.env.PORT) || 3000,
  ENVIRONMENT: process.env.NODE_ENV || "development",
  DB_URL: process.env.DB_URL || "url",
};

export default config;
