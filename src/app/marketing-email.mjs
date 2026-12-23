/**
 * Disenos del correo de Marketing. Los usan el Worker (al enviar) y la pantalla
 * (vista previa), para que lo que se ve sea lo mismo que se manda.
 */
export const MARKETING_DESIGNS = {
  portal: {
    subject: 'Your Pacifica Farms documents are available',
    title: 'Your documents are available',
    body: 'You can sign in with this same email address to view your invoices, receiving documents, and account statements.',
  },
  christmas: {
    subject: 'Merry Christmas from Pacifica Farms',
    title: 'Merry Christmas',
    body: 'Dear customer,\n\nThank you for your business and your trust this year. It has been a pleasure growing with you.\n\nWe wish you, your family, and your team a warm holiday season and a great start to 2027.',
  },
};

const escapeHtml = value => String(value || '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');

export function marketingEmailHtml({ design, title, body, portalUrl, assetsUrl = portalUrl }) {
  const known = Object.hasOwn(MARKETING_DESIGNS, design) ? design : 'portal';
  const safeTitle = escapeHtml(String(title || '').trim() || MARKETING_DESIGNS[known].title);
  const text = String(body || '').replace(/\r\n/g, '\n').trim();
  if (known === 'christmas') {
    const paragraphs = text.split(/\n{2,}/).filter(Boolean)
      .map(part => `<p style="margin:0 0 16px">${escapeHtml(part).replaceAll('\n', '<br>')}</p>`).join('');
    return `<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#eef3f1;font-family:Arial,Segoe UI,sans-serif;color:#18324a"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff"><tr><td style="background:#074c73;border-top:6px solid #e9ad3d"><img src="${assetsUrl}/pacifica-farms-christmas-banner.png" width="600" alt="Pacifica Farms" style="display:block;width:100%;height:auto"></td></tr><tr><td style="background:#074c73;padding:0 40px 34px;text-align:center"><h1 style="margin:0;font-family:Georgia,serif;font-weight:normal;font-size:36px;line-height:1.2;color:#ffffff">${safeTitle}</h1><p style="margin:10px 0 0;font-size:15px;color:#f8ce62">and a Happy New Year from Pacifica Farms</p></td></tr><tr><td style="padding:36px 48px 12px;font-size:16px;line-height:1.7;color:#29435b">${paragraphs}<p style="margin:0">Warm regards,<br><strong style="color:#074c73">The Pacifica Farms team</strong></p></td></tr><tr><td style="padding:22px 48px 34px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #d9e3df"><tr><td style="padding-top:20px;font-size:13px;line-height:1.5;color:#5c7180">Need an invoice over the holidays?<br>Your portal is always open.</td><td align="right" style="padding-top:20px"><a href="${portalUrl}" style="display:inline-block;background:#f8c744;color:#18324a;text-decoration:none;border-radius:6px;padding:12px 20px;font-weight:bold;font-size:13px">Go to my portal</a></td></tr></table></td></tr><tr><td style="background:#074c73;padding:16px;text-align:center;color:#d9f1e9;font-size:12px">Pacifica Farms | Customer Support</td></tr></table></td></tr></table></body></html>`;
  }
  const safeBody = escapeHtml(text).replaceAll('\n', '<br>');
  const logoUrl = `${assetsUrl}/pacifica-farms-marketing-logo.png`;
  return `<!doctype html><html><body style="margin:0;background:#eef3f1;font-family:Arial,Segoe UI,sans-serif;color:#18324a"><div style="width:100%;margin:0;padding:0"><div style="background:#074c73;padding:22px 5%;color:#fff;border-top:6px solid #e9ad3d"><table role="presentation" width="100%"><tr><td><img src="${logoUrl}" alt="Pacifica Farms" width="150" style="display:block;max-width:150px;height:auto"></td><td align="right" style="font-size:11px;color:#f8ce62;letter-spacing:1px">CLIENT PORTAL</td></tr></table><div style="height:1px;background:rgba(255,255,255,.3);margin:18px 0"></div><p style="margin:0 0 8px;color:#f8ce62;font-size:12px;font-weight:bold;letter-spacing:1px">PACIFICA FARMS</p><h1 style="margin:0;font-size:25px;line-height:1.2;color:#fff">${safeTitle}</h1><p style="margin:10px 0 0;font-size:14px;line-height:1.6;color:#f4fbf8">${safeBody}</p></div><div style="background:#fff;padding:22px 5%"><h2 style="margin:0 0 6px;color:#074c73;font-size:18px">Everything in one place</h2><p style="margin:0 0 16px;color:#5c7180;font-size:13px">Access your documents quickly and securely.</p><div style="background:#eef7f1;border-radius:12px;padding:14px;margin-bottom:10px"><strong style="color:#18324a">▣ &nbsp; Invoices</strong><br><span style="font-size:12px;color:#607482">View and download your invoices.</span></div><div style="background:#fff7df;border-radius:12px;padding:14px;margin-bottom:20px"><strong style="color:#18324a">▧ &nbsp; Receiving Documents</strong><br><span style="font-size:12px;color:#607482">Review your receiving documents.</span></div><div style="background:#074c73;border-radius:12px;padding:18px;text-align:center"><h2 style="margin:0 0 5px;color:#fff;font-size:17px">Sign in to your portal</h2><p style="margin:0 0 15px;color:#d9f1e9;font-size:12px">Your information is always available.</p><a href="${portalUrl}" style="display:block;background:#f8c744;color:#18324a;text-decoration:none;border-radius:7px;padding:13px 10px;font-weight:bold;font-size:13px">ACCESS MY PORTAL&nbsp; ↗</a></div></div><div style="background:#fff;border-top:1px solid #d9e3df;padding:18px 5%;text-align:center;color:#5c7180;font-size:12px"><strong style="color:#18324a">Pacifica Farms | Customer Support</strong><br><span style="display:block;margin-top:8px">Thank you for trusting us.</span><span style="display:block;margin-top:8px;font-size:10px;color:#8a9aa4">This is an informational notification.</span></div></div></body></html>`;
}
