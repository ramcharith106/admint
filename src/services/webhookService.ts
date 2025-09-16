const WEBHOOK_URL =
  import.meta.env.VITE_N8N_WEBHOOK_URL ||
  'https://primary-production-fdb4.up.railway.app/webhook-test/admint-create';

interface CampaignPayload {
  [key: string]: any;
}

/**
 * Sends the campaign form data along with UID to the n8n webhook
 * and returns the generated campaign preview (headline, caption, image).
 */
export async function sendToAdmintWebhook(data: CampaignPayload, uid: string) {
  const payload = { ...data, uid };

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Webhook error: ${response.status}`);
    }

    const result = await response.json();

    if (!result.image || !result.headline || !result.caption) {
      throw new Error('Incomplete response from automation');
    }

    return result;
  } catch (err) {
    console.error('WebhookService error:', err);
    throw err;
  }
}
