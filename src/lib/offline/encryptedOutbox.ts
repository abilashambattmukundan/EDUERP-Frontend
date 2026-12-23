export type OutboxStatus="queued"|"syncing"|"synced"|"failed";
export type OfflineMutation<TPayload=unknown>={resource:string;payload:TPayload;idempotencyKey?:string};
export type EncryptedPayload={iv:Uint8Array;ciphertext:ArrayBuffer};
export type OutboxMetadata={id:string;resource:string;idempotencyKey:string;createdAt:string;status:OutboxStatus;attempts:number;lastError?:string};
type StoredOutboxRecord=OutboxMetadata&EncryptedPayload;
export interface OfflineKeyProvider{getEncryptionKey():Promise<CryptoKey>;}
export interface OfflineMutationTransport{send<TPayload>(input:{resource:string;payload:TPayload;idempotencyKey:string}):Promise<void>;}
export type OutboxSyncResult={sent:number;failed:number;skippedOffline:boolean};
const STORE_NAME="operations";
const MAX_PAYLOAD_BYTES=1024*1024;
const RESOURCE_PATTERN=/^EDU-(?:00[1-9]|0[1-3]\d|04[0-4])$/;
export async function encryptOfflinePayload<TPayload>(payload:TPayload,key:CryptoKey):Promise<EncryptedPayload>{
 if(key.algorithm.name!=="AES-GCM")throw new Error("Offline encryption requires an AES-GCM key.");
 const serialized=JSON.stringify(payload);if(serialized===undefined)throw new Error("Offline payload must be JSON serializable.");
 const plaintext=new TextEncoder().encode(serialized);if(plaintext.byteLength===0||plaintext.byteLength>MAX_PAYLOAD_BYTES)throw new Error("Offline payload must be between 1 byte and 1 MB.");
 const iv=crypto.getRandomValues(new Uint8Array(12));const ciphertext=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,plaintext);return{iv,ciphertext};
}
export async function decryptOfflinePayload<TPayload>(encrypted:EncryptedPayload,key:CryptoKey):Promise<TPayload>{
 const plaintext=await crypto.subtle.decrypt({name:"AES-GCM",iv:encrypted.iv},key,encrypted.ciphertext);return JSON.parse(new TextDecoder().decode(plaintext)) as TPayload;
}
function idbRequest<T>(request:IDBRequest<T>):Promise<T>{return new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error??new Error("IndexedDB request failed."));});}
function transactionDone(transaction:IDBTransaction):Promise<void>{return new Promise((resolve,reject)=>{transaction.oncomplete=()=>resolve();transaction.onabort=()=>reject(transaction.error??new Error("IndexedDB transaction aborted."));transaction.onerror=()=>reject(transaction.error??new Error("IndexedDB transaction failed."));});}
/** Queue foundation; key material is never persisted and an authenticated key provider is mandatory. */
export class EncryptedOutbox{
 private databasePromise?:Promise<IDBDatabase>;
 constructor(private readonly keys:OfflineKeyProvider,private readonly transport:OfflineMutationTransport,private readonly databaseName="forma-encrypted-outbox-v1",private readonly isOnline:()=>boolean=()=>typeof navigator==="undefined"||navigator.onLine){}
 async enqueue<TPayload>(mutation:OfflineMutation<TPayload>):Promise<OutboxMetadata>{
  if(!RESOURCE_PATTERN.test(mutation.resource))throw new Error("A valid EDU module resource is required.");
  const id=crypto.randomUUID();const idempotencyKey=mutation.idempotencyKey?.trim()||crypto.randomUUID();const key=await this.keys.getEncryptionKey();const encrypted=await encryptOfflinePayload(mutation.payload,key);
  const record:StoredOutboxRecord={id,resource:mutation.resource,idempotencyKey,createdAt:new Date().toISOString(),status:"queued",attempts:0,iv:encrypted.iv,ciphertext:encrypted.ciphertext};
  const database=await this.openDatabase();const transaction=database.transaction(STORE_NAME,"readwrite");const done=transactionDone(transaction);transaction.objectStore(STORE_NAME).put(record);await done;return this.toMetadata(record);
 }
 async listMetadata():Promise<OutboxMetadata[]>{
  const database=await this.openDatabase();const transaction=database.transaction(STORE_NAME,"readonly");const done=transactionDone(transaction);
  const records=await idbRequest(transaction.objectStore(STORE_NAME).getAll() as IDBRequest<StoredOutboxRecord[]>);await done;
  return records.map(record=>this.toMetadata(record)).sort((a,b)=>a.createdAt.localeCompare(b.createdAt));
 }
 async synchronize():Promise<OutboxSyncResult>{
  if(!this.isOnline())return{sent:0,failed:0,skippedOffline:true};
  const database=await this.openDatabase();const transaction=database.transaction(STORE_NAME,"readonly");const done=transactionDone(transaction);
  const records=await idbRequest(transaction.objectStore(STORE_NAME).getAll() as IDBRequest<StoredOutboxRecord[]>);await done;
  let sent=0,failed=0;
  for(const record of records.filter(item=>item.status==="queued"||item.status==="failed")){
   await this.updateRecord({...record,status:"syncing",lastError:undefined});
   try{
    const key=await this.keys.getEncryptionKey();const payload=await decryptOfflinePayload<unknown>(record,key);
    await this.transport.send({resource:record.resource,payload,idempotencyKey:record.idempotencyKey});
    await this.updateRecord({...record,status:"synced",attempts:record.attempts+1,lastError:undefined});sent++;
   }catch{
    await this.updateRecord({...record,status:"failed",attempts:record.attempts+1,lastError:"Synchronization failed. Retry after checking the connection and session."});failed++;
   }
  }
  return{sent,failed,skippedOffline:false};
 }
 async clearSynced():Promise<number>{
  const database=await this.openDatabase();const transaction=database.transaction(STORE_NAME,"readwrite");const done=transactionDone(transaction);const store=transaction.objectStore(STORE_NAME);
  const records=await idbRequest(store.getAll() as IDBRequest<StoredOutboxRecord[]>);const synced=records.filter(record=>record.status==="synced");
  for(const record of synced)store.delete(record.id);await done;return synced.length;
 }
 private async updateRecord(record:StoredOutboxRecord):Promise<void>{const database=await this.openDatabase();const transaction=database.transaction(STORE_NAME,"readwrite");const done=transactionDone(transaction);transaction.objectStore(STORE_NAME).put(record);await done;}
 private toMetadata(record:StoredOutboxRecord):OutboxMetadata{const{id,resource,idempotencyKey,createdAt,status,attempts,lastError}=record;return{id,resource,idempotencyKey,createdAt,status,attempts,lastError};}
 private openDatabase():Promise<IDBDatabase>{
  if(typeof indexedDB==="undefined")return Promise.reject(new Error("Encrypted offline storage is unavailable in this browser."));
  if(!this.databasePromise)this.databasePromise=new Promise((resolve,reject)=>{
   const request=indexedDB.open(this.databaseName,1);
   request.onupgradeneeded=()=>{const database=request.result;if(!database.objectStoreNames.contains(STORE_NAME)){const store=database.createObjectStore(STORE_NAME,{keyPath:"id"});store.createIndex("status","status",{unique:false});store.createIndex("createdAt","createdAt",{unique:false});}};
   request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error??new Error("Unable to open encrypted offline storage."));request.onblocked=()=>reject(new Error("Encrypted offline storage upgrade is blocked by another tab."));
  });
  return this.databasePromise;
 }
}
