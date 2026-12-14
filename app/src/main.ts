import {
  RunningServer,
  startServer,
  stopServer,
} from './server';

let activeServer: RunningServer | undefined;
let shutdownStarted = false;

export async function bootstrap(): Promise<void> {
  try {
    activeServer = await startServer();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[orders-api] startup failed: ${message}`);
    process.exitCode = 1;
    return;
  }

  process.once('SIGINT', () => {
    void shutdown('SIGINT');
  });
  process.once('SIGTERM', () => {
    void shutdown('SIGTERM');
  });
}

async function shutdown(signal: NodeJS.Signals): Promise<void> {
  if (shutdownStarted) {
    return;
  }

  shutdownStarted = true;
  const running = activeServer;

  if (!running) {
    return;
  }

  console.log(`[orders-api] received ${signal}; closing HTTP server`);

  const forceCloseTimer = setTimeout(() => {
    console.error('[orders-api] forcing remaining HTTP connections to close');
    running.server.closeAllConnections();
  }, 10_000);
  forceCloseTimer.unref();

  try {
    await stopServer(running);
    console.log('[orders-api] HTTP server stopped');
    process.exitCode = 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[orders-api] shutdown failed: ${message}`);
    process.exitCode = 1;
  } finally {
    clearTimeout(forceCloseTimer);
  }
}

if (require.main === module) {
  void bootstrap();
}