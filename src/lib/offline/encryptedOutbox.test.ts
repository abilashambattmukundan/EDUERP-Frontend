import{beforeAll,describe,expect,it}from"vitest";
import{decryptOfflinePayload,encryptOfflinePayload}from"./encryptedOutbox";
beforeAll(()=>{if(!globalThis.crypto?.subtle)throw new Error("Web Crypto is required for encrypted offline storage tests.");});
describe("encrypted offline payloads",()=>{
 it("encrypts JSON and restores it with the session key",async()=>{
  const key=await crypto.subtle.generateKey({name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
  const payload={studentId:"STU-001",attendance:"Present",reason:"Verified classroom register"};
  const encrypted=await encryptOfflinePayload(payload,key);expect(new TextDecoder().decode(encrypted.ciphertext)).not.toContain("STU-001");
  await expect(decryptOfflinePayload(encrypted,key)).resolves.toEqual(payload);
 });
 it("rejects ciphertext modified after encryption",async()=>{
  const key=await crypto.subtle.generateKey({name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
  const encrypted=await encryptOfflinePayload({amount:1250},key);const changed=new Uint8Array(encrypted.ciphertext.slice(0));changed[0]^=0xff;
  await expect(decryptOfflinePayload({iv:encrypted.iv,ciphertext:changed.buffer},key)).rejects.toThrow();
 });
 it("rejects payloads larger than one megabyte",async()=>{
  const key=await crypto.subtle.generateKey({name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
  await expect(encryptOfflinePayload({data:"x".repeat(1024*1024+10)},key)).rejects.toThrow("1 MB");
 });
});
