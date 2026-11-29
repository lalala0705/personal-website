import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const script=fs.readFileSync('life.js','utf8');
test('compact trip tags toggle closed, switch content, remember each trip and pause videos',()=>{
 let paused=0;const focus=[];
 const c={tripContentTabs:new Map(),lifeSelection:'xuancheng',lifeEscape:s=>s,renderTripItinerary:()=>'<p>行程安排</p>',lifeView:{querySelectorAll:()=>[{pause:()=>paused++}]},updateTravelDetail:tab=>focus.push(tab)};vm.createContext(c);
 vm.runInContext(script.slice(script.indexOf('function renderTripDetail('),script.indexOf('function worldTripLayout(')),c);
 const trip={id:'xuancheng',title:'宣城',itinerary:{},photos:[{src:'full.webp'}],videos:[{src:'sunset.mp4'}]};
 assert.match(c.renderTripDetail(trip),/life-small-tabs/);assert.doesNotMatch(c.renderTripDetail(trip),/<details|<video/);
 c.toggleTripContent('photos');assert.match(c.renderTripDetail(trip),/<video/);assert.match(c.renderTripDetail(trip),/aria-expanded="true"/);
 c.toggleTripContent('photos');assert.doesNotMatch(c.renderTripDetail(trip),/<video/);
 c.toggleTripContent('guide');assert.match(c.renderTripDetail(trip),/行程安排/);assert.doesNotMatch(c.renderTripDetail(trip),/<video/);
 c.lifeSelection='other';c.toggleTripContent('photos');assert.equal(c.tripContentTabs.get('xuancheng'),'guide');assert.equal(c.tripContentTabs.get('other'),'photos');
 assert.equal(paused,4);assert.deepEqual(focus,['photos','photos','guide','photos']);
});
