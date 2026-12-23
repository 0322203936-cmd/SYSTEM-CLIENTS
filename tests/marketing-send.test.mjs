import test from 'node:test';
import assert from 'node:assert/strict';
import { deliverCampaign } from '../server/marketing-send.mjs';
import { marketingEmailHtml } from '../src/app/marketing-email.mjs';

test('retrying a campaign only sends to those who are missing', async () => {
  const campaign = { sentTo: [] };
  const inbox = [];
  let down = true;
  const send = async email => { if (email === 'b@x.test' && down) throw new Error('caido'); inbox.push(email); };
  const saved = [];
  const save = async record => saved.push([...record.sentTo]);
  const recipients = ['a@x.test', 'b@x.test', 'c@x.test'];
  const first = await deliverCampaign({ campaign, recipients, send, save });
  assert.deepEqual([first.sent, first.failed.map(item => item.email)], [2, ['b@x.test']]);
  assert.deepEqual(saved, [['a@x.test'], ['a@x.test', 'c@x.test']]);
  down = false;
  const second = await deliverCampaign({ campaign, recipients, send, save });
  assert.deepEqual([second.sent, second.skipped, second.failed.length], [1, 2, 0]);
  assert.deepEqual(inbox, ['a@x.test', 'c@x.test', 'b@x.test']);
});

test('the marketing email escapes what the user types', () => {
  for (const design of ['portal', 'christmas', 'otro']) {
    const html = marketingEmailHtml({ design, title: '<img src=x>', body: 'uno\n\n<script>dos', portalUrl: 'https://portal.test' });
    assert.ok(!html.includes('<img src=x>') && !html.includes('<script>'));
    assert.ok(html.includes('&lt;script&gt;dos') && !html.includes('undefined'));
  }
});
