// TypeScript support for reindiandikarc-baileys (CJS/NodeNext-require).
export = ReinBaileys;
declare namespace ReinBaileys {
  export type AnyObj = Record<string, any>;
  export interface WAVersion { 0: number; 1: number; 2: number; length: 3; [i: number]: number; }
  export type AuthenticationCreds = AnyObj;
  export type SignalKeyStore = AnyObj;
  export type AuthenticationState = { creds: AuthenticationCreds; keys: SignalKeyStore | any };
  export interface SocketConfig extends AnyObj {
    version?: number[] | WAVersion;
    auth?: AuthenticationState;
    printQRInTerminal?: boolean;
    browser?: any;
    logger?: any;
  }
  export interface WASocket extends AnyObj {
    user?: AnyObj; ws?: any; ev: AnyObj;
    sendMessage: (...args: any[]) => Promise<any>;
    end: (...args: any[]) => any;
    logout?: (...args: any[]) => Promise<any>;
  }
  export type WASocketFactory = (config: SocketConfig) => WASocket;

  export const makeWASocket: WASocketFactory;
  export const DisconnectReason: AnyObj;
  export function useMultiFileAuthState(folder: string): Promise<{ state: AuthenticationState; saveCreds: () => Promise<void> }>;
  export function makeCacheableSignalKeyStore(store: any, logger?: any, cache?: any): any;
  export function fetchLatestBaileysVersion(options?: AnyObj): Promise<{ version: number[]; isLatest: boolean; error?: any }>;
  export function fetchLatestWaWebVersion(options?: AnyObj): Promise<any>;
  export function generateWAMessage(jid: string, content: any, options?: AnyObj): Promise<any>;
  export function generateWAMessageFromContent(jid: string, content: any, options?: AnyObj): any;
  export function generateWAMessageContent(content: any, options?: AnyObj): Promise<any>;
  export function generateForwardMessageContent(message: any, options?: AnyObj): any;
  export function prepareWAMessageMedia(message: any, options?: AnyObj): Promise<any>;
  export function downloadMediaMessage(message: any, type?: any, options?: AnyObj, ctx?: any): Promise<any>;
  export function downloadContentFromMessage(message: any, type: string, options?: AnyObj): Promise<any>;
  export function getContentType(content: any): string | undefined;
  export function extractMessageContent(content: any): any;
  export function normalizeMessageContent(content: any): any;
  export function getAggregateVotesInPollMessage(msg: any, meId?: string): any[];
  export function updateMessageWithPollUpdate(msg: any, update: any): any;
  export function updateMessageWithReceipt(msg: any, receipt: any): any;
  export function updateMessageWithReaction(msg: any, reaction: any): any;
  export function getDevice(id: string): any;
  export function jidDecode(jid?: string): any;
  export function jidEncode(user: string, server: string, device?: number, agent?: number): string;
  export function jidNormalizedUser(jid: string): string;
  export function areJidsSameUser(jid1?: string, jid2?: string): boolean;
  export function isJidGroup(jid?: string): boolean;
  export function isJidBroadcast(jid?: string): boolean;
  export function isJidStatusBroadcast(jid?: string): boolean;
  export function isJidNewsletter(jid?: string): boolean;
  export function isJidMetaAI(jid?: string): boolean;
  export function isLidUser(jid?: string): boolean;
  export function isPnUser(jid?: string): boolean;
  export function isHostedLidUser(jid?: string): boolean;
  export function isHostedPnUser(jid?: string): boolean;
  export function getServerFromDomainType(domainType?: any): string;
  export function generateMessageID(prefix?: string): string;
  export function generateMessageIDV2(userId?: string): string;
  export function generateParticipantHashV2(participants: string[]): string;
  export function encodeWAMessage(message: any): Uint8Array | Buffer;
  export function encodeNewsletterMessage(message: any): Uint8Array | Buffer;
  export function encodeSignedDeviceIdentity(account: any, includeSignatureKey?: boolean): any;
  export function delay(ms: number): Promise<void>;
  export function unixTimestampSeconds(date?: Date): number;
  export const proto: any;
  export const Curve: any;
  export const BufferJSON: any;
  export const initAuthCreds: any;
  export const makeInMemoryStore: any;
  export const Browsers: any;
  export const WAMessageStubType: any;
  export const WA_DEFAULT_EPHEMERAL: any;
  export const getUrlInfo: any;
  export const getUrlFromDirectPath: any;
  export const toReadable: any;
  export const toBuffer: any;
  export const getStream: any;
  export const isBaileys: any;
  export class AIRich { constructor(sock?: any, opts?: any); [k: string]: any; }
  export class Button { constructor(...args: any[]); [k: string]: any; }
  export class ButtonV2 { constructor(...args: any[]); [k: string]: any; }
  export class Carousel { constructor(...args: any[]); [k: string]: any; }
  export class ORich extends AIRich {}
  export class Toolkit { [k: string]: any; static [k: string]: any; }
  export class BaseBuilder { [k: string]: any; static [k: string]: any; }
  export function prepareRichResponseMessage(input?: AnyObj): any;
  export function tokenizeCode(code?: string, language?: string): any;
  export function tokenizeCodeV2(code?: string, language?: string): any;
}
