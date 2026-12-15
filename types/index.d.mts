// TypeScript support for reindiandikarc-baileys (ESM).
// Permissive typings for common exports + nakano/itsuki compat.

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
  user?: AnyObj;
  ws?: any;
  ev: AnyObj;
  sendMessage: (...args: any[]) => Promise<any>;
  end: (...args: any[]) => any;
  logout?: (...args: any[]) => Promise<any>;
}

export declare function makeWASocket(config: SocketConfig): WASocket;
export default makeWASocket;

export declare const DisconnectReason: AnyObj;
export declare function useMultiFileAuthState(folder: string): Promise<{ state: AuthenticationState; saveCreds: () => Promise<void> }>;
export declare function makeCacheableSignalKeyStore(store: any, logger?: any, cache?: any): any;
export declare function fetchLatestBaileysVersion(options?: AnyObj): Promise<{ version: number[]; isLatest: boolean; error?: any }>;
export declare function fetchLatestWaWebVersion(options?: AnyObj): Promise<any>;

export declare function generateWAMessage(jid: string, content: any, options?: AnyObj): Promise<any>;
export declare function generateWAMessageFromContent(jid: string, content: any, options?: AnyObj): any;
export declare function generateWAMessageContent(content: any, options?: AnyObj): Promise<any>;
export declare function generateForwardMessageContent(message: any, options?: AnyObj): any;
export declare function prepareWAMessageMedia(message: any, options?: AnyObj): Promise<any>;
export declare function downloadMediaMessage(message: any, type?: any, options?: AnyObj, ctx?: any): Promise<any>;
export declare function downloadContentFromMessage(message: any, type: string, options?: AnyObj): Promise<any>;
export declare function getContentType(content: any): string | undefined;
export declare function extractMessageContent(content: any): any;
export declare function normalizeMessageContent(content: any): any;
export declare function getAggregateVotesInPollMessage(msg: any, meId?: string): any[];
export declare function updateMessageWithPollUpdate(msg: any, update: any): any;
export declare function updateMessageWithReceipt(msg: any, receipt: any): any;
export declare function updateMessageWithReaction(msg: any, reaction: any): any;
export declare function getDevice(id: string): any;

export declare function jidDecode(jid?: string): any;
export declare function jidEncode(user: string, server: string, device?: number, agent?: number): string;
export declare function jidNormalizedUser(jid: string): string;
export declare function areJidsSameUser(jid1?: string, jid2?: string): boolean;
export declare function isJidGroup(jid?: string): boolean;
export declare function isJidBroadcast(jid?: string): boolean;
export declare function isJidStatusBroadcast(jid?: string): boolean;
export declare function isJidNewsletter(jid?: string): boolean;
export declare function isJidMetaAI(jid?: string): boolean;
export declare function isLidUser(jid?: string): boolean;
export declare function isPnUser(jid?: string): boolean;
export declare function isHostedLidUser(jid?: string): boolean;
export declare function isHostedPnUser(jid?: string): boolean;
export declare function getServerFromDomainType(domainType?: any): string;

export declare function generateMessageID(prefix?: string): string;
export declare function generateMessageIDV2(userId?: string): string;
export declare function generateParticipantHashV2(participants: string[]): string;
export declare function encodeWAMessage(message: any): Uint8Array | Buffer;
export declare function encodeNewsletterMessage(message: any): Uint8Array | Buffer;
export declare function encodeSignedDeviceIdentity(account: any, includeSignatureKey?: boolean): any;
export declare function delay(ms: number): Promise<void>;
export declare function unixTimestampSeconds(date?: Date): number;

export declare const proto: any;
export declare const Curve: any;
export declare const BufferJSON: any;
export declare const initAuthCreds: any;
export declare const makeInMemoryStore: any;
export declare const Browsers: any;
export declare const WAMessageStubType: any;
export declare const WA_DEFAULT_EPHEMERAL: any;
export declare const getUrlInfo: any;
export declare const getUrlFromDirectPath: any;
export declare const toReadable: any;
export declare const toBuffer: any;
export declare const getStream: any;
export declare const isBaileys: any;

// Rich message / nakano-compat
export declare class AIRich { constructor(sock?: any, opts?: any); [k: string]: any; }
export declare class Button { constructor(...args: any[]); [k: string]: any; }
export declare class ButtonV2 { constructor(...args: any[]); [k: string]: any; }
export declare class Carousel { constructor(...args: any[]); [k: string]: any; }
export declare class ORich extends AIRich {}
export declare class Toolkit { [k: string]: any; static [k: string]: any; }
export declare class BaseBuilder { [k: string]: any; static [k: string]: any; }
export declare function prepareRichResponseMessage(input?: AnyObj): any;
export declare function tokenizeCode(code?: string, language?: string): any;
export declare function tokenizeCodeV2(code?: string, language?: string): any;

// Common misc exports
export declare const makeKeyedMutex: any;
export declare const makeMutex: any;
export declare const promiseTimeout: any;
export declare const bindWaitForConnectionUpdate: any;
export declare const bindWaitForEvent: any;
export declare const generateMdTagPrefix: any;
export declare const getHttpStream: any;
export declare const extractImageThumb: any;
export declare const encodeBigEndian: any;
export declare const generateRegistrationId: any;
export declare const md5: any;
export declare const hkdf: any;
export declare const derivePairingCodeKey: any;
export declare const signedKeyPair: any;
export declare const bytesToCrockford: any;
export declare const isJidBot: any;
export declare const isJidUser: any;
export declare const jidServer: any;
export declare const jidUser: any;
export declare const getCallStatusFromNode: any;
export declare const mediaMessageSHA256B64: any;
export declare const decryptMediaMessageBuffer: any;
export declare const encryptMediaMessageBuffer: any;
export declare const getAudioDuration: any;
export declare const getAudioWaveform: any;
