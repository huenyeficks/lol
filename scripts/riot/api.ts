import { riotGet } from './client'; import { platformHost,regionalHost } from './routing'; import type { Account,Rank } from '../types';
export interface RiotAccount {puuid:string;gameName:string;tagLine:string} export interface Summoner {id:string;accountId:string;puuid:string;profileIconId:number;summonerLevel:number}
export const resolveAccount=(a:Account)=>riotGet<RiotAccount>(`${regionalHost(a.region)}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(a.gameName)}/${encodeURIComponent(a.tagLine)}`);
export const getSummoner=(a:Account,p:string)=>riotGet<Summoner>(`${platformHost(a.platform)}/lol/summoner/v4/summoners/by-puuid/${encodeURIComponent(p)}`);
export const getRanks=(a:Account,id:string)=>riotGet<Rank[]>(`${platformHost(a.platform)}/lol/league/v4/entries/by-summoner/${encodeURIComponent(id)}`);
export const getMatchIds=(a:Account,p:string,count:number)=>riotGet<string[]>(`${regionalHost(a.region)}/lol/match/v5/matches/by-puuid/${encodeURIComponent(p)}/ids?start=0&count=${count}`);
export const getMatch=(a:Account,id:string)=>riotGet<unknown>(`${regionalHost(a.region)}/lol/match/v5/matches/${encodeURIComponent(id)}`);
