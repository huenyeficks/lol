import { z } from 'zod';
export const accountSchema=z.object({gameName:z.string().trim().min(1),tagLine:z.string().trim().min(1),platform:z.string(),region:z.enum(['EUROPE','AMERICAS','ASIA','SEA']),label:z.string().trim().min(1),enabled:z.boolean().default(true),primary:z.boolean().optional(),puuid:z.string().optional()});
export const accountsSchema=z.object({accounts:z.array(accountSchema)}).superRefine((v,c)=>{if(v.accounts.filter(a=>a.primary).length>1)c.addIssue({code:'custom',message:'Only one primary account is allowed'});});
export type Account=z.infer<typeof accountSchema>;
export type Role='TOP'|'JUNGLE'|'MID'|'ADC'|'SUPPORT'|'UNKNOWN';
export interface Rank {queueType:string;tier:string;rank:string;leaguePoints:number;wins:number;losses:number}
export interface Match {matchId:string;puuid:string;accountLabel:string;riotId:string;platform:string;gameCreation:string;gameDuration:number;queueId:number;queueName:string;gameVersion:string;patch:string;championId:number;championName:string;role:Role;lane:string;teamPosition:string;win:boolean;kills:number;deaths:number;assists:number;kda:number;cs:number;csPerMinute:number;gold:number;goldPerMinute:number;damageToChampions:number;damagePerMinute:number;visionScore:number;visionPerMinute:number;killParticipation:number;items:number[];summonerSpells:number[];teamKills:number;teamObjectives:Record<string,number>}
