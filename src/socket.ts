import {Client,type StompSubscription} from '@stomp/stompjs';import type {StreamEvent} from './types';
export class ChatSocket {
 private client:Client;private subscriptions=new Map<number,StompSubscription>();private wanted=new Set<number>();
 constructor(token:string,private event:(id:number,e:StreamEvent)=>void,private status:(ready:boolean)=>void){this.client=new Client({brokerURL:import.meta.env.VITE_WS_URL||`${location.protocol==='https:'?'wss:':'ws:'}//${location.host}/ws`,connectHeaders:{Authorization:`Bearer ${token}`},reconnectDelay:3000,connectionTimeout:10000,heartbeatIncoming:10000,heartbeatOutgoing:10000,onConnect:()=>{this.subscriptions.clear();for(const id of this.wanted)this.subscribe(id);this.status(true)},onWebSocketClose:()=>{this.subscriptions.clear();this.status(false)},onStompError:()=>{this.status(false);void this.client.deactivate()}});this.client.activate()}
 get ready(){return this.client.connected}
 subscribe(id:number){this.wanted.add(id);if(!this.ready||this.subscriptions.has(id))return;this.subscriptions.set(id,this.client.subscribe(`/user/queue/chat/${id}`,m=>{try{const e=JSON.parse(m.body) as StreamEvent;if(['CHUNK','DONE','ERROR'].includes(e.type)&&typeof e.content==='string')this.event(id,e)}catch{/* ignore malformed frames */}}))}
 unsubscribe(id:number){this.wanted.delete(id);if(this.ready)this.subscriptions.get(id)?.unsubscribe();this.subscriptions.delete(id)}
 send(id:number,content:string){if(!this.ready)throw Error('Disconnected');this.subscribe(id);this.client.publish({destination:`/app/chat/${id}`,body:JSON.stringify({content})})}
 close(){this.wanted.clear();this.subscriptions.clear();void this.client.deactivate()}
}
