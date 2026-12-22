import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getVideoEmbedUrl } from '../../src/lib/video.ts';

test('VIDEO-01 every kind of YouTube link opens the same player', () => {
  for (const link of [
    'https://www.youtube.com/watch?v=aqz-KE-bpKQ&t=10s',
    'https://m.youtube.com/watch?v=aqz-KE-bpKQ',
    'https://youtu.be/aqz-KE-bpKQ?si=abc',
    'https://www.youtube.com/shorts/aqz-KE-bpKQ',
    'https://www.youtube.com/live/aqz-KE-bpKQ',
  ]) {
    assert.equal(
      getVideoEmbedUrl(link),
      'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1',
      link,
    );
  }
});

test('VIDEO-02 Facebook video links are accepted', () => {
  for (const link of [
    'https://www.facebook.com/example/videos/123456/',
    'https://www.facebook.com/watch/?v=123456',
    'https://www.facebook.com/reel/123456',
    'https://fb.watch/abc123/',
  ]) {
    assert.ok(getVideoEmbedUrl(link)?.startsWith('https://www.facebook.com/plugins/'), link);
  }
});

test('VIDEO-03 anything else is refused', () => {
  for (const link of [
    'not a link',
    'http://www.youtube.com/watch?v=aqz-KE-bpKQ',
    'https://www.youtube.com/@channel',
    'https://www.facebook.com/example',
    'https://youtube.com.evil.example/watch?v=aqz-KE-bpKQ',
    'javascript:alert(1)',
  ]) {
    assert.equal(getVideoEmbedUrl(link), null, link);
  }
});
