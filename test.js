const assert=require('node:assert/strict');
const fs=require('node:fs');const P=require('./data.js');
assert.equal(P.missions.length,6);assert.equal(P.months,42);
assert.equal(P.missions.reduce((a,m)=>a+m[2],0),2500);
assert.equal(P.missions.reduce((a,m)=>a+m[3],0),3600);
assert.equal(P.groups.reduce((a,m)=>a+m[2],0),3600);
assert.equal(P.increments.reduce((a,m)=>a+m[1],0),1100);
assert.equal(P.missions.reduce((a,m)=>a+m[9],0),3);
assert.equal(P.missions.reduce((a,m)=>a+m[10],0),4);
assert.equal(new Set(P.products.map(x=>x[0])).size,P.products.length);
assert.equal(P.products.filter(x=>x[0].startsWith('BB')).length,5);
assert.equal(P.products.filter(x=>! /^(BB|GH|NCS|HVCH)/.test(x[0])).length,12);
for(const m of P.missions){assert.ok(m[4]>=1&&m[5]<=42&&m[4]<=m[5]);for(const id of m[7].split(' '))assert.ok(P.products.some(x=>x[0]===id));}
new Function(fs.readFileSync('app.js','utf8'));new Function(fs.readFileSync('model.html','utf8').match(/<script>\s*([\s\S]*?)<\/script>/)[1]);
console.log('R01 consistency and JavaScript syntax checks passed');
const X=require('./register.js');assert.equal(X.evidence.length,44);assert.equal(X.costs.length,31);assert.equal(X.costs.reduce((a,x)=>a+x[5],0),1100);for(const m of P.missions)assert.equal(X.costs.filter(x=>x[1]===m[0]).reduce((a,x)=>a+x[5],0),m[3]-m[2]);
