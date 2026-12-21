import axios,{AxiosError} from "axios";
export type ApiFieldError={field:string;message:string};
export type ApiErrorEnvelope={code?:string;message?:string;fieldErrors?:ApiFieldError[];correlationId?:string;retryable?:boolean};
export class ApiRequestError extends Error{constructor(message:string,readonly code?:string,readonly fieldErrors:ApiFieldError[]=[],readonly correlationId?:string,readonly retryable=false){super(message);this.name="ApiRequestError"}}
const apiBaseUrl=import.meta.env.VITE_API_BASE_URL??"/api/v1";
export const api=axios.create({baseURL:apiBaseUrl,timeout:20000,headers:{"Content-Type":"application/json","Accept":"application/json"}});
api.interceptors.request.use(config=>{config.headers.set("X-Correlation-ID",crypto.randomUUID());return config});
api.interceptors.response.use(response=>response,(error:unknown)=>{if(axios.isAxiosError<ApiErrorEnvelope>(error)){const data=error.response?.data;return Promise.reject(new ApiRequestError(data?.message??error.message,data?.code,data?.fieldErrors??[],data?.correlationId,error.code==="ECONNABORTED"||Boolean(data?.retryable)))}return Promise.reject(error)});
export function isApiRequestError(error:unknown):error is ApiRequestError{return error instanceof ApiRequestError}
export type PageRequest={page:number;pageSize:number;sort?:string;direction?:"asc"|"desc";search?:string};
export type PageResult<T>={items:T[];page:number;pageSize:number;total:number;hasMore:boolean};
