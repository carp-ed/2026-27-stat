import { createClient } from 'https://jsdelivr.net';

const SUPABASE_URL = 'https://oxvlecdgjeiqhucazotm.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_48HPI5sVRSnwQWlvrofF0g_HwRy3IGz';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 共用登入檢查：若尚未登入，自動提示輸入你唯一的帳號密碼（登入一次後全站通用）
export async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) return session;

  const email = window.prompt('請輸入裁判系統登入 Email：');
  if (!email) return null;
  const password = window.prompt('請輸入密碼：');
  if (!password) return null;

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: password
  });

  if (error) {
    alert('登入失敗：' + error.message);
    return null;
  }
  return data.session;
}
