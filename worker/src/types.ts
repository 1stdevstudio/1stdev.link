export interface Env {
  DB: D1Database;
  KV: KVNamespace;
  ENVIRONMENT?: string;
  BASE_URL?: string;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  EMAIL_TRANSPORT?: 'resend' | 'cloudflare';
  EMAIL?: {send(message:{from:{address:string;name:string};to:string[];subject:string;text:string}):Promise<unknown>};
  EMAIL_FROM?: string;
  MEDIA?: R2Bucket;
  DOMAIN_REDIRECT?: string;
}

export * from '../../shared/types.js';
