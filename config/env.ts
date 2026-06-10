import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

function getEnvString(key: string, defaultValue: string): string {
  return process.env[key] ?? defaultValue;
}

function getEnvNumber(key: string, defaultValue: number): number {
  const value = process.env[key];
  return value ? parseInt(value, 10) : defaultValue;
}

function getEnvBoolean(key: string, defaultValue: boolean): boolean {
  const value = process.env[key];
  if (value === undefined) return defaultValue;
  return value.toLowerCase() === 'true';
}

export const env = {
  baseUrl: getEnvString('BASE_URL', 'https://www.demoblaze.com'),
  apiUrl: getEnvString('API_URL', 'https://api.demoblaze.com'),
  headless: getEnvBoolean('HEADLESS', true),
  workers: getEnvNumber('WORKERS', 2),
  retries: getEnvNumber('RETRIES', process.env.CI ? 2 : 1),
  timeout: getEnvNumber('TIMEOUT', 60_000),
} as const;
