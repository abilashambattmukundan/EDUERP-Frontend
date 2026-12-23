import axios from "axios";
export type ApiFieldError={field:string;message:string};
export type ApiErrorEnvelope={code?:string;message?:string;fieldErrors?:ApiFieldError[];correlationId?:string;retryable?:boolean};
export type ApiFailureKind="offline"|"unauthenticated"|"forbidden"|"validation"|"conflict"|"rate-limited"|"unavailable"|"unknown";
export class ApiRequestError extends Error{
 constructor(message:string,readonly code?:string,readonly fieldErrors:ApiFieldError[]=[],readonly correlationId?:string,readonly retryable=false,readonly httpStatus?:number,readonly offline=false){super(message);this.name="ApiRequestError";}
 get kind():ApiFailureKind{
  if(this.offline)return"offline";if(this.httpStatus===401)return"unauthenticated";if(this.httpStatus===403)return"forbidden";
  if(this.httpStatus===400||this.httpStatus===422)return"validation";if(this.httpStatus===409)return"conflict";if(this.httpStatus===429)return"rate-limited";
  if(!this.httpStatus||this.httpStatus>=500)return"unavailable";return"unknown";
 }
 get userMessage():string{
  switch(this.kind){
   case"offline":return"You are offline. Reconnect to continue with live institutional data.";
   case"unauthenticated":return"Your session is missing or has expired. Sign in again.";
   case"forbidden":return"You do not have permission to perform this action in the current institution or branch.";
   case"validation":return"Some information needs attention. Review the highlighted fields.";
   case"conflict":return"This record changed elsewhere. Refresh it before trying again.";
   case"rate-limited":return"Too many requests were made. Wait briefly before retrying.";
   case"unavailable":return"The service is temporarily unavailable. Your changes have not been confirmed.";
   default:return"The request could not be completed. Contact support with the reference below.";
  }
 }
}
const apiBaseUrl=import.meta.env.VITE_API_BASE_URL??"/api/v1";
export const api=axios.create({baseURL:apiBaseUrl,timeout:20000,headers:{"Content-Type":"application/json","Accept":"application/json"}});
api.interceptors.request.use(config=>{config.headers.set("X-Correlation-ID",crypto.randomUUID());return config;});
api.interceptors.response.use(response=>response,(error:unknown)=>{
 if(axios.isAxiosError<ApiErrorEnvelope>(error)){
  const data=error.response?.data,status=error.response?.status;
  const offline=typeof navigator!=="undefined"&&!navigator.onLine;
  const timedOut=error.code==="ECONNABORTED"||error.code==="ETIMEDOUT";
  const retryable=data?.retryable??(offline||timedOut||!error.response||status===408||status===425||status===429||(status!==undefined&&status>=500));
  const codes:Record<number,string>={401:"unauthenticated",403:"forbidden",404:"not-found",409:"conflict",422:"validation",429:"rate-limited",503:"service-unavailable"};
  const requestId=error.config?.headers?.["X-Correlation-ID"];
  return Promise.reject(new ApiRequestError(data?.message??"The API request failed.",data?.code??(status===undefined?(offline?"offline":timedOut?"timeout":"network-error"):codes[status]??"http-error"),data?.fieldErrors??[],data?.correlationId??(typeof requestId==="string"?requestId:undefined),retryable,status,offline));
 }
 return Promise.reject(error);
});
export function isApiRequestError(error:unknown):error is ApiRequestError{return error instanceof ApiRequestError;}
export function isAuthenticationError(error:unknown):error is ApiRequestError{return isApiRequestError(error)&&error.kind==="unauthenticated";}
export function isPermissionDeniedError(error:unknown):error is ApiRequestError{return isApiRequestError(error)&&error.kind==="forbidden";}
export type PageRequest={page:number;pageSize:number;sort?:string;direction?:"asc"|"desc";search?:string};
export type PageResult<T>={items:T[];page:number;pageSize:number;total:number;hasMore:boolean};
