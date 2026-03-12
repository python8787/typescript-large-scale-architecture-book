class Logger {

    log(message: string): void {
        console.log("[LOG]", message);
    }

    error(message: string): void {
        console.error("[ERROR]", message);
    }
}

const logger = new Logger();

logger.log("Application started");
logger.error("Something went wrong");