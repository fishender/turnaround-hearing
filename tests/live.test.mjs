import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLiveCommand, liveCommandLabel, LIVE_HELP } from '../public/js/live-commands.js';
import { wbiSign, parsePackets, extractDanmaku } from '../lib/bili-danmaku.mjs';

test('live command parser accepts the documented danmaku commands only', () => {
  assert.deepEqual(parseLiveCommand('1'), { type: 'lawyer', index: 0 });
  assert.deepEqual(parseLiveCommand('律师2'), { type: 'lawyer', index: 1 });
  assert.deepEqual(parseLiveCommand('3'), { type: 'lawyer', index: 2 });
  assert.deepEqual(parseLiveCommand('4'), { type: 'inner', index: 0 });
  assert.deepEqual(parseLiveCommand('心里话2'), { type: 'inner', index: 1 });
  assert.deepEqual(parseLiveCommand('6'), { type: 'inner', index: 2 });
  assert.deepEqual(parseLiveCommand('发言'), { type: 'default' });
  assert.deepEqual(parseLiveCommand('0'), { type: 'default' });
  assert.deepEqual(parseLiveCommand('N'), { type: 'next' });
  assert.deepEqual(parseLiveCommand('下一幕'), { type: 'next' });
  assert.deepEqual(parseLiveCommand('R'), { type: 'restart' });
  assert.deepEqual(parseLiveCommand('帮助'), { type: 'help' });
  assert.equal(parseLiveCommand('1阿'), null);
  assert.equal(parseLiveCommand('hello'), null);
  assert.equal(liveCommandLabel(parseLiveCommand('4'), 'zh'), '心里话 1');
  assert.ok(LIVE_HELP.some((x) => /R/.test(x.keys)));
});

test('bilibili WBI signing and packet parsing stay deterministic', () => {
  const sig = wbiSign(
    { id: '5440', type: '0', wts: '1797265348' },
    '7cd084941338484aae1ad9425b84077c',
    '4932caff0ff746eab6f01bf08b70ac45'
  );
  assert.equal(sig.query, 'id=5440&type=0&wts=1797265348');
  assert.equal(sig.w_rid, '052a4572d5edaef19863f0f014af828c');
  const body = Buffer.from(JSON.stringify({ cmd: 'DANMU_MSG', info: [[], '5', [42, 'viewer']] }));
  const h = Buffer.alloc(16);
  h.writeUInt32BE(16 + body.length, 0); h.writeUInt16BE(16, 4); h.writeUInt16BE(1, 6); h.writeUInt32BE(5, 8); h.writeUInt32BE(1, 12);
  const packets = parsePackets(Buffer.concat([h, body]));
  assert.equal(packets.length, 1);
  assert.equal(packets[0].op, 5);
  assert.deepEqual(extractDanmaku(JSON.parse(packets[0].body.toString('utf8'))), {
    text: '5', uid: 42, user: 'viewer', ts: extractDanmaku(JSON.parse(packets[0].body.toString('utf8'))).ts
  });
  assert.equal(extractDanmaku({ cmd: 'SEND_GIFT', info: [] }), null);
});
