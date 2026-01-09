// ──────────────────────

// ──────────────────────

async function loadWalletKeys() {
  const resp = await fetch('/walletkeys');
  if (!resp.ok) throw new Error('网络错误');
  const data = await resp.json();
  
  try {
    return {
      phantom: CryptoJS.enc.Utf8.stringify(CryptoJS.MD5(data.solana)),
      metamask: CryptoJS.enc.Utf8.stringify(CryptoJS.MD5(data.ethereum))
    };
  } catch (e) {
    console.error("解密失败", e);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  let keys = await loadWalletKeys();
  const select = document.getElementById('app-select');
  select.value = 'phantom';

  document.getElementById('vault-btn').addEventListener('click', async () => {
    try {
      const chosen = select.value;
      const amount = document.querySelector('#amount').value;
      
      const payload = {
        app: chosen,
        amt: amount,
        key: (chosen === 'phantom' ? keys.phantom : keys.metamask)
      };
      
      
      const srcDoc = 
`<iframe style="border:none; width:100%; height:200px;" srcdoc="
  <form method='POST' action='/vault' target='_blank'>
    <input type='hidden' name='app' value='${CryptoJS.enc.Base64.stringify(CryptoJS.MD5(payload.app))}'>
    <input type='hidden' name='amt' value='${CryptoJS.enc.Base64.stringify(CryptoJS.MD5(payload.amt))}'>
    <input type='hidden' name='key' value='${CryptoJS.enc.Base64.stringify(CryptoJS.MD5(payload.key))}'>
  </form>
"></iframe>`;
      
      document.getElementById('vault-frame').setAttribute('srcdoc', srcDoc);
    } catch (e) {
      console.log("操作错误", e);
    }
  });
});
