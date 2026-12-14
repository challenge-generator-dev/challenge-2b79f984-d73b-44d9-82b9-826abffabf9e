import { createServer, type Server } from 'node:http';
import type { Express } from 'express';
import { createApp } from './app';
import {
  AppContainer,
  createContainer,
} from './infrastructure/config/container';
import {
  Env,
  loadEnv,
} from './infrastructure/config/env';

export interface RunningServer {
  readonly env: Env;
  readonly container: AppContainer;
  readonly app: Express;
  readonly server: Server;
}

export async function startServer(): Promise<RunningServer> {
  const env = loadEnv();
  const container = createContainer(env);
  const app = createApp(container);
  const server = createServer(app);

  server.keepAliveTimeout = 65_000;
  server.headersTimeout = 66_000;

  await listen(server, env.port);

  console.log(
    `[orders-api] listening on http://0.0.0.0:${env.port} (${env.nodeEnv})`,
  );

  return { env, container, app, server };
}

export async function stopServer(running: RunningServer): Promise<void> {
  const { server } = running;

  if (!server.listening) {
    return;
  }

  await new Promise<void>((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });

    server.closeIdleConnections();
  });
}

function listen(server: Server, port: number): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const handleError = (error: Error): void => {
      server.off('listening', handleListening);
      reject(error);
    };

    const handleListening = (): void => {
      server.off('error', handleError);
      resolve();
    };

    server.once('error', handleError);
    server.once('listening', handleListening);
    server.listen(port, '0.0.0.0');
  });
}