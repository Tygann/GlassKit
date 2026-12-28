import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const hash=b=>createHash('sha256').update(b).digest('hex');
const manifest=JSON.parse(readFileSync(new URL('../material-source/manifest.json',import.meta.url)));
test('reviewed shader outputs match exact manifest geometry, lossless WebP and decoded pixels',async()=>{
 assert.equal(manifest.upstream.commit,'38ed8b9b2792e80cc6878230f395318a9c1d4d61');
 assert.equal(manifest.entries.length,12);const names=new Set();
 for(const e of manifest.entries){const filename=e.output.path.split('/').at(-1);assert.ok(!names.has(filename));names.add(filename);const b=readFileSync(new URL('../src/assets/'+filename,import.meta.url));assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(b.toString('ascii',12,16),'VP8L');assert.equal(b.length,e.output.bytes);assert.equal(hash(b),e.output.sha256);assert.equal(e.geometry.width*2,e.output.width);assert.equal(e.geometry.height*2,e.output.height);assert.equal(e.exactDecodedPixels,true);const rgba=await sharp(b).ensureAlpha().raw().toBuffer();assert.equal(hash(rgba),e.output.pixelSha256)}
 assert.equal(hash(readFileSync(new URL('../material-source/engine.ts',import.meta.url))),manifest.upstream.engineSha256);
 assert.equal(hash(readFileSync(new URL('../material-source/glass-surface.tsx',import.meta.url))),manifest.upstream.faceSourceSha256);
});
