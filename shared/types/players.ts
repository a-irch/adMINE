export interface OpPlayer {
  uuid: string;
  name: string;
  level: number;
  bypassesPlayerLimit: boolean;
}

export interface BannedPlayer {
  uuid: string;
  name: string;
  created: string; // Date
  source: string;
  expires: string; // Date or "forever"
  reason?: string;
}

export interface BannedIp {
  ip: string;
  created: string; // Date
  source: string;
  expires: string; // Date or "forever"
  reason?: string;
}

export interface WhitelistedPlayer {
  uuid: string;
  name: string;
}