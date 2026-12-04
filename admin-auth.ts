export type SignInResult =
  | { ok: true }
  | { ok: false; reason: 'not_configured' | 'invalid_credentials' | 'not_admin' | 'network' }

// Real verification must happen against Supabase Auth plus the existing `admins` table.
// Until that is connected, sign-in always fails instead of pretending to authenticate.
export const isAuthConfigured = false

export async function signInAdmin(_email: string, _password: string): Promise<SignInResult> {
  return { ok: false, reason: 'not_configured' }
}

export const SIGN_IN_ERROR_MESSAGES: Record<Exclude<SignInResult, { ok: true }>['reason'], string> = {
  not_configured: '登入驗證服務尚未連接，目前無法登入。請待系統管理者完成 Supabase 驗證設定。',
  invalid_credentials: '電子郵件或密碼錯誤，請再試一次。',
  not_admin: '此帳號沒有管理員權限。',
  network: '連線發生問題，請稍後再試。',
}
