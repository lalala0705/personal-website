import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const script=fs.readFileSync('life.js','utf8');
test('itinerary guide and media are independent native folds, both initially closed',()=>{
 const c={lifeEscape:s=>s,renderTripItinerary:()=>'<p>行程安排</p>'};vm.createContext(c);
 vm.runInContext(script.slice(script.indexOf('function renderTripDetail('),script.indexOf('function worldTripLayout(')),c);
 const html=c.renderTripDetail({title:'宣城',itinerary:{},photos:[{src:'full.webp',thumbnail:'small.webp'}],videos:[{src:'sunset.mp4'}]});
 assert.equal((html.match(/<details class="trip-content-fold/g)||[]).length,2);assert.doesNotMatch(html,/<details[^>]* open/);assert.match(html,/行程安排/);assert.match(html,/影像 · 1 张照片 · 1 段视频/);assert.match(html,/data-life-photo="full.webp"/);assert.match(html,/video controls/);assert.doesNotMatch(html,/data-life-trip-tab/);
});
test('closing media fold pauses playback, opening it does not',()=>{
 let listener,paused=0;const c={lifeView:{addEventListener:(_,fn)=>listener=fn}};vm.createContext(c);
 const start=script.indexOf("lifeView.addEventListener('toggle'");vm.runInContext(script.slice(start,script.indexOf('\n',start)),c);
 const target={open:true,matches:()=>true,querySelectorAll:()=>[{pause:()=>paused++}]};listener({target});assert.equal(paused,0);target.open=false;listener({target});assert.equal(paused,1);
});
