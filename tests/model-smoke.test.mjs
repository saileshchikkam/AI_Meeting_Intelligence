import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { spawn, execFileSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
test("actual browser Whisper and Qwen model inference", {timeout:600000}, async()=>{
 const dir=await mkdtemp(join(tmpdir(),"signal-smoke-")); const audio=join(dir,"fictional.wav");
 execFileSync("espeak-ng",["-w",audio,"The team agreed to launch the project on Monday."]);
 const server=spawn("python",["-m","http.server","8766","--bind","127.0.0.1","--directory","public"],{stdio:"ignore"});
 let browser;
 try {
  let ready=false;for(let i=0;i<50;i++){try{if((await fetch("http://127.0.0.1:8766")).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}assert.ok(ready);
  browser=await chromium.launch();const p=await browser.newPage({viewport:{width:1280,height:900}});
  await p.goto("http://127.0.0.1:8766");
  await p.getByRole("button",{name:"Audio",exact:true}).click();await p.locator("#audio").setInputFiles(audio);await p.locator("#transcribe").click();
  await p.waitForFunction(()=>/Transcription ready|Unable to finish/.test(document.querySelector("#status").textContent),{},{timeout:240000});
  assert.match(await p.locator("#status").textContent(),/Transcription ready/);
  assert.match(await p.locator("#transcript").inputValue(),/project|monday|team/i);
  await p.locator("#sample").click();await p.locator("#engine").selectOption("ai");await p.locator("#analyze").click();
  await p.waitForFunction(()=>/Analysis complete|Unable to finish/.test(document.querySelector("#status").textContent),{},{timeout:300000});
  assert.match(await p.locator("#status").textContent(),/Analysis complete/);
  assert.match(await p.locator("#output").textContent(),/Unverified AI draft/);
  assert.ok((await p.locator("#output .section").first().textContent()).length>35);
  await p.close();
 } finally {await browser?.close();server.kill();await rm(dir,{recursive:true,force:true})}
});
