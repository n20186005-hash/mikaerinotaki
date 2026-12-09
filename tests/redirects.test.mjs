import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.mjs';

const target = 'https://mikaerinotaki.com/en/nearby/?q=a%20b&x=1';
for (const input of [
  'http://mikaerinotaki.com/en/nearby/?q=a%20b&x=1',
  'http://www.mikaerinotaki.com/en/nearby/?q=a%20b&x=1',
  'https://www.mikaerinotaki.com/en/nearby/?q=a%20b&x=1',
]) {
  test(`redirects ${input} in one hop with path and query`, async () => {
    const response = await worker.fetch(new Request(input), { ASSETS: { fetch() { throw Error('unexpected asset fetch'); } } });
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), target);
  });
}
test('canonical URL and other hosts delegate unchanged, preserving assets and 404', async () => {
  for (const [url, status] of [[target, 200], ['https://mikaerinotaki.com/no-such-page/', 404], ['https://preview.example/no-such-page/', 404], ['https://www.mikaerinotaki.com.example/no-such-page/', 404]]) {
    const request = new Request(url);
    let calls = 0;
    const response = await worker.fetch(request, { ASSETS: { fetch(actual) { calls++; assert.equal(actual, request); return new Response('asset', {status}); } } });
    assert.equal(calls, 1);
    assert.equal(response.status, status);
    assert.equal(response.headers.get('location'), null);
  }
});
