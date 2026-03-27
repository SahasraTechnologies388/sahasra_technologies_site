
export class LoggerService {
  log(message: string) {
    console.log(`[INFO] [${new Date().toISOString()}] ${message}`);
  }

  error(message: string, stack?: string) {
    console.error(`[ERROR] [${new Date().toISOString()}] ${message}`);
    if (stack) {
      console.error(stack);
    }
  }

  info(message: string) {
    this.log(message);
  }
}

export const logger = new LoggerService();
