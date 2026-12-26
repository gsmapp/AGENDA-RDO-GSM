const sbConfigKey = 'agenda_gsm_supabase_cfg_v1';
const DEFAULT_SUPABASE_CONFIG = {
  url: 'https://gunmjjselksvwtnmzcuy.supabase.co',
  key: 'sb_publishable_8owndFg-xgA5Mju_lblz6A_NTOMH8P1',
  table: 'agenda_registros'
};
let sbSession = Object.assign(
  {
    url: DEFAULT_SUPABASE_CONFIG.url,
    key: DEFAULT_SUPABASE_CONFIG.key,
    table: DEFAULT_SUPABASE_CONFIG.table,
    user_id: null,
    user_email: '',
    access_token: null,
    refresh_token: null,
    expires_at: 0
  },
  JSON.parse(localStorage.getItem(sbConfigKey) || '{}')
);
