import type {ReactNode} from 'react';import type {Stats} from '../types';
export const fmt=(n:number,d=1)=>Number.isFinite(n)?n.toFixed(d):'—';
export function Empty({children}:{children:ReactNode}){return <div className="empty">{children}</div>}
export function Metrics({s}:{s:Stats}){const data=[['Games',s.games.toString()],['Win rate',`${fmt(s.winRate)}%`],['KDA',fmt(s.kda,2)],['CS/min',fmt(s.csPerMinute,2)],['Gold/min',fmt(s.goldPerMinute,0)],['Damage/min',fmt(s.damagePerMinute,0)],['Vision/min',fmt(s.visionPerMinute,2)]];return <div className="metrics">{data.map(([k,v])=><div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>}
export function Form({items}:{items:boolean[]}){return <div className="form" aria-label="Recent results">{items.length?items.map((w,i)=><span className={w?'win':'loss'} title={w?'Win':'Loss'} key={i}>{w?'W':'L'}</span>):<small>No matches tracked yet</small>}</div>}
