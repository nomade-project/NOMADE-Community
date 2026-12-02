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

test('SSH target is derived from local interfaces and the installing user',async()=>{
 const {clientSshTarget}=await import('../scripts/nomade-setup-link.mjs');
 const interfaces={tailscale0:[{family:'IPv4',internal:false,address:'100.64.1.2'}],eth0:[{family:'IPv4',internal:false,address:'192.0.2.10'}],wlan0:[{family:'IPv4',internal:false,address:'198.51.100.20'}]};
 assert.equal(clientSshTarget({SUDO_USER:'alice',SSH_CONNECTION:'203.0.113.1 12345 198.51.100.20 22'},interfaces),'alice@198.51.100.20');
 assert.equal(clientSshTarget({SUDO_USER:'bob'},interfaces),'bob@192.0.2.10');
 assert.equal(clientSshTarget({SUDO_USER:'root'},interfaces),null);
 assert.equal(clientSshTarget({SUDO_USER:'bad;command'},interfaces),null);
});
