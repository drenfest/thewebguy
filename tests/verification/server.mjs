// Only launched by the runner with a credential-free environment.
import { createServer } from 'node:http';
import { Socket } from 'node:net';

// Defense in depth: even SSR code cannot call production services from this process.
const originalFetch = globalThis.fetch;
globalThis.fetch = (input, options) => {
  const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
  const method = options?.method || input?.method || 'GET';
  if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || !['GET', 'HEAD'].includes(method.toUpperCase()) || /^\/(api|local)(\/|$)/.test(url.pathname)) throw new Error('Verification server blocked an integration request');
  return originalFetch(input, { ...options, redirect: 'error' });
};
const originalConnect = Socket.prototype.connect;
Socket.prototype.connect = function (...args) {
  const first = Array.isArray(args[0]) ? args[0][0] : args[0];
  const host = typeof first === 'object' ? first.host || first.hostname : typeof args[1] === 'string' ? args[1] : 'localhost';
  if (!['localhost', '127.0.0.1', '::1'].includes(host) || typeof first === 'string' || first?.path) throw new Error('Verification server blocked an outbound socket');
  return originalConnect.apply(this, args);
};
const { handler } = await import('../../build/handler.js');

createServer((request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  if (!['GET', 'HEAD'].includes(request.method) || /^\/(api|local)(\/|$)/.test(path)) {
    response.writeHead(403, { 'content-type': 'text/plain' });
    response.end('Verification server: integrations and mutations disabled');
    return;
  }
  handler(request, response);
}).listen(Number(process.env.PORT), '127.0.0.1', () => console.log('VERIFICATION READY'));
