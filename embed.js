// The only file you need to edit. The publishable key is safe to be public.
(() => {
  const url = 'https://aadsyrcdmfswclepqlic.supabase.co';
  const key = 'sb_publishable_pkCl96qtuoWM_leXp_ck0A_r9PKz9O3';
  window.THREAD = { url, key };

  window.thread = async (code) => {
    const res = await fetch(`${url}/rest/v1/rpc/get_thread`, {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_code: code })
    });
    if (!res.ok) throw new Error(`thread: request failed (${res.status})`);
    const data = await res.json();
    if (data === null) throw new Error('thread: code not found');
    return data;
  };
})();
