import { readProviderBillingCode } from '@cindy/maker-shared/error-redaction';
import type { TFunction } from 'i18next';
import { providerLimitFromMessage as sharedProviderLimit } from '../../shared/providerErrors';

export { isQuotaExhaustedErrorMessage } from '../../shared/providerErrors';

const RATE_LIMIT_PREFIX = /^(?:(?:HTTP\s+)?429(?:\s+Too Many Requests)?|(?:[\w.-]+ )?API error \(429\)|API error: (?:Request rejected \(429\)|429))\s*[:·]?$/i;

function isOtherHttpCode(code: unknown): boolean {
  if (typeof code !== 'number' && typeof code !== 'string') return false;
  const value = String(code).trim();
  return /^[1-5]\d{2}$/.test(value) && value !== '429';
}

export function providerLimitFromMessage(message: string): ReturnType<typeof sharedProviderLimit> {
  const limit = sharedProviderLimit(message);
  if (!message.includes('rate_limit_')) return limit;
  const start = message.indexOf('{');
  if (start < 0) return limit;
  const prefix = message.slice(0, start).trim();
  if (prefix && !RATE_LIMIT_PREFIX.test(prefix)) return limit;
  const body = message.slice(start);
  try {
    type ProviderError = { type?: unknown; status?: unknown; code?: unknown };
    const response = JSON.parse(body) as ProviderError & { error?: ProviderError };
    const error = response.error ?? response;
    if ([response.status, error.status].some(status => status != null && status !== 429 && status !== '429')
      || isOtherHttpCode(response.code) || isOtherHttpCode(error.code)) {
      return limit === 'RATE_LIMITED' ? undefined : limit;
    }
    if (limit === 'RATE_LIMITED' || (error.type !== 'rate_limit_error' && error.type !== 'rate_limit_exceeded')) return limit;
    const billingCode = readProviderBillingCode(429, body)
      ?? (error !== response && typeof response.code === 'string'
        ? readProviderBillingCode(429, JSON.stringify({ code: response.code }))
        : undefined);
    return billingCode ? 'QUOTA_EXCEEDED' : 'RATE_LIMITED';
  } catch {
    return limit;
  }
}

export function providerRateLimitText(t: TFunction, resetAt: string | null): string {
  return resetAt
    ? t('settings.auxiliaryModels.http.429') + ' · ' + t('chat.subscriptionAccountError.poolRetryUntil', { resetAt })
    : t('providerError.RATE_LIMITED');
}
