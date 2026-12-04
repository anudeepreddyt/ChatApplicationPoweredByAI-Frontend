export type Category='CASUAL'|'PROFESSIONAL'|'CREATIVE';
export interface Conversation {id:number;title:string;category:Category;createdAt:string;updatedAt:string}
export interface Message {id:number;sender:'USER'|'AI';content:string;createdAt:string}
export interface Profile {id:number;username:string;email:string;chatBotName:string;createdAt:string}
export interface StreamEvent {type:'CHUNK'|'DONE'|'ERROR';content:string}
