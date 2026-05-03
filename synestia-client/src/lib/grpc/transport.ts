/**
 * SYNESTIA — ConnectRPC Transport Client
 *
 * Uses expo/fetch as the base fetcher to bypass React Native's XMLHttpRequest
 * limitation which chokes on HTTP/2 streaming required by gRPC-Web / Connect.
 *
 * @see tech-stack: @connectrpc/connect-web 2.0.1
 */
import { createConnectTransport } from '@connectrpc/connect-web';
import { fetch } from 'expo/fetch';

const GRPC_BACKEND_URL = process.env.EXPO_PUBLIC_GRPC_BACKEND_URL ?? 'http://localhost:5050';

/**
 * Singleton Connect transport instance.
 * All ConnectRPC service clients MUST use this transport to ensure HTTP/2
 * streaming compatibility through expo/fetch's native implementation.
 */
export const connectTransport = createConnectTransport({
  baseUrl: GRPC_BACKEND_URL,
  // Inject expo/fetch to replace the default browser Fetch API.
  // Without this wiring, RN's XMLHttpRequest will break HTTP/2 streams.
  fetch: fetch as typeof globalThis.fetch,
});
