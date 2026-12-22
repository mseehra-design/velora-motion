import test from 'node:test';
import assert from 'node:assert/strict';
import {clamp01, progress, easeOutCubic, smoothstep, lerp, staggerProgress} from '../src/timing.ts';
test('progress clamps before start and after end',()=>{
  assert.equal(progress(0,10,20),0); assert.equal(progress(20,10,20),.5);
  assert.equal(progress(30,10,20),1); assert.equal(progress(99,10,20),1);
});
test('rejects invalid timing',()=>{
  for(const d of [0,-1,Infinity,NaN]) assert.throws(()=>progress(1,0,d),RangeError);
  assert.throws(()=>progress(NaN),RangeError);
});
test('easing endpoints and monotonicity',()=>{
  for(const fn of [easeOutCubic,smoothstep]){
    assert.equal(fn(0),0); assert.equal(fn(1),1);
    let previous=0;
    for(let i=0;i<=100;i++){const next=fn(i/100); assert.ok(next>=previous && next<=1); previous=next;}
  }
});
test('interpolation handles ascending and descending values',()=>{
  assert.equal(lerp(10,0,.5),5); assert.equal(lerp(0,10,2),10); assert.equal(clamp01(-2),0);
});
test('stagger delays successive words and validates parameters',()=>{
  assert.equal(staggerProgress(5,1,0,20,5),0);
  assert.ok(staggerProgress(10,0,0,20,5)>staggerProgress(10,1,0,20,5));
  assert.equal(staggerProgress(30,2,0,20,5),1);
  assert.throws(()=>staggerProgress(0,-1,0,20,5),RangeError);
});
