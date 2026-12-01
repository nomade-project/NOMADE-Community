import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
const installer=join(import.meta.dirname,'..','install.sh');
test('native installer has valid Bash syntax',()=>{
 const result=spawnSync('bash',['-n',installer],{encoding:'utf8'});
 assert.equal(result.status,0,result.error?.message||result.stderr);
});
test('native installer rejects unexpected arguments before doing any work',()=>{
 const result=spawnSync('bash',[installer,'--unexpected'],{encoding:'utf8'});
 assert.equal(result.status,1,result.stderr);
 assert.match(result.stderr,/Usage: sudo bash install.sh/);
});
