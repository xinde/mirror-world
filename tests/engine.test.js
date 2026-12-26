import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {equal,move,parseLevel,solve} from '../engine.js';
import {stages} from '../levels.js';

test('全部关卡合法，直接重放最短路径均可同时到家',()=>{
  assert.equal(stages.length,32);
  assert.equal(new Set(stages.map(rows=>rows.join())).size,32);
  for(const rows of stages){
    const level=parseLevel(rows);
    for(const map of level.maps){
      assert.equal(map.length,level.height*level.width);
      assert.match(map,/^[.#@H]+$/);
      assert.equal(map.split('@').length,2);
      assert.equal(map.split('H').length,2);
    }
    const path=solve(level);
    assert.ok(path.length>=6&&path.length<=23);
    let state=level.start;
    for(const direction of path) {
      assert.ok(!equal(state,level.goals));
      const next=move(level,state,direction);
      assert.notDeepEqual(next,state);
      next.forEach((pos,side)=>assert.notEqual(level.maps[side][pos],'#'));
      state=next;
    }
    assert.deepEqual(state,level.goals);
    assert.deepEqual(solve(level,state),[]);
  }
});

test('上下同向、左右镜像，可独立撞墙，到家后仍能移动',()=>{
  const level=parseLevel(['@.. ..@','.#. ...','..H H..']);
  assert.deepEqual(move(level,level.start,1),[0,2]);
  assert.deepEqual(move(level,level.start,2),[1,1]);
  assert.deepEqual(move(level,[1,1],3),[1,4]);
  assert.deepEqual(move(level,[8,6],0),[5,3]);
  assert.deepEqual(move(level,[5,6],2),[5,6]);
  assert.equal(solve(level).length,4);
});
test('不可达局面返回 null',()=>{
  const level=parseLevel(['@# #@','#H H#']);
  assert.equal(solve(level),null);
});

test('PWA 入口和所有图标存在',()=>{
  const root = new URL('../', import.meta.url);
  const manifest=JSON.parse(readFileSync(new URL('manifest.webmanifest', root),'utf8'));
  assert.equal(manifest.start_url,'./');
  assert.equal(manifest.scope,'./');
  for(const icon of manifest.icons) {
    const image=readFileSync(new URL(icon.src, root));
    assert.equal(icon.sizes,image.readUInt32BE(16)+'x'+image.readUInt32BE(20));
  }
});
