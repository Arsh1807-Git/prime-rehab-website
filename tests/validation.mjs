import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validate} from '../lib/validate.ts'
import {treatments,hindi} from '../lib/data.ts'
import {render} from '../lib/render.ts'
import {svg} from '../lib/icons.ts'
const valid={name:'Test Patient',phone:'9000000000',date:'2031-10-10',time:'10:15',service:'joint',consent:'on',visit:'clinic'}
const check=d=>validate({...valid,...d},Date.parse('2031-10-09'))
test('Indian local date and number',()=>{
 assert.equal(check({}).preferred_at,'2031-10-10T04:45:00.000Z')
 assert.equal(check({}).phone,'919000000000')
})
test('invalid requests',()=>{
 for(const bad of [{consent:''},{date:'2031-02-30'},{date:'2030-01-01'},{time:'25:10'},{name:'  '},{phone:'123'},{service:'fake'},{service:'home'},{email:'invalid'},{visit:'remote'},{message:'x'.repeat(401)}])assert.equal(check(bad),null)
})
test('13 complete services in each language',()=>{
 for(const list of [treatments,hindi]){
 assert.equal(list.length,13)
 for(const row of list){
 assert.equal(row.length,6)
 const page=render(list===hindi,row[0],true,svg)
 assert.ok(page.includes('<h1>'+row[1]+'</h1>'))
 assert.ok(page.includes('data-book="'+row[0]+'"'))
 }
 }
})
