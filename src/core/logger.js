const LOG_LEVELS = { error: 0, warn: 1, info: 2, debug: 3 };

const currentLevel = LOG_LEVELS[process.env.LOG_LEVEL] ?? 2;

function timestamp() {
  return new Date().toISOString();
}

export const logger = {
  info(...args) {
    if (currentLevel >= 2) console.log(`[${timestamp()}] [INFO]`, ...args);
  },
  warn(...args) {
    if (currentLevel >= 1) console.warn(`[${timestamp()}] [WARN]`, ...args);
  },
  error(...args) {
    if (currentLevel >= 0) console.error(`[${timestamp()}] [ERROR]`, ...args);
  },
  debug(...args) {
    if (currentLevel >= 3) console.log(`[${timestamp()}] [DEBUG]`, ...args);
  },
};
