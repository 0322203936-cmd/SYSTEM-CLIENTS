/**
 * Envia una campana un destinatario a la vez y anota cada entrega al momento.
 * Si algo falla, repetir la misma campana solo manda a quienes faltan.
 */
export async function deliverCampaign({ campaign, recipients, send, save }) {
  const delivered = new Set(campaign.sentTo || []);
  const failed = [];
  let sent = 0;
  for (const recipient of recipients) {
    if (delivered.has(recipient)) continue;
    try {
      await send(recipient);
    } catch (error) {
      failed.push({ email: recipient, message: String(error?.message || 'No se pudo enviar.') });
      continue;
    }
    sent += 1;
    delivered.add(recipient);
    campaign.sentTo = [...delivered];
    await save(campaign);
  }
  return { sent, skipped: recipients.length - sent - failed.length, failed };
}
