import { env } from '@config/env';

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const priority: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40
};

class Logger {
  private readonly currentLevel: LogLevel;

  constructor(level: string = env.logLevel) {
    this.currentLevel = this.normalizeLevel(level);
  }

  debug(message: string, meta?: unknown): void {
    this.write('debug', message, meta);
  }

  info(message: string, meta?: unknown): void {
    this.write('info', message, meta);
  }

  warn(message: string, meta?: unknown): void {
    this.write('warn', message, meta);
  }

  error(message: string, meta?: unknown): void {
    this.write('error', message, meta);
  }

  private write(level: LogLevel, message: string, meta?: unknown): void {
    if (priority[level] < priority[this.currentLevel]) {
      return;
    }

    const timestamp = new Date().toISOString();
    const payload = meta === undefined ? '' : ` ${JSON.stringify(meta, null, 2)}`;
    // Centralized logging keeps test files readable and makes CI output consistent.
    console.log(`[${timestamp}] [${level.toUpperCase()}] ${message}${payload}`);
  }

  private normalizeLevel(level: string): LogLevel {
    return ['debug', 'info', 'warn', 'error'].includes(level) ? (level as LogLevel) : 'info';
  }
}

export const logger = new Logger();
