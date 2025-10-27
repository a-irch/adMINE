import type { GameTime } from "../types/game";
import type { BytesValue, Units } from "../types/server";

export const formatBytes = (bytes: number, decimals: number = 2): BytesValue => {
    if (bytes <= 0) return {
    value : 0,
    units : 'Bytes'
  };

  const k = 1024; 
  const dm = decimals < 0 ? 0 : decimals;
  
  const units : Units[] = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  const value = bytes / Math.pow(k, i);
  const formattedValue = parseFloat(value.toFixed(dm));

  return {
    value : formattedValue,
    units : units[i] || 'Bytes'
  };
}

export const formatMinecraftTime = (globalTime : number): GameTime => {
  const day = Math.floor((globalTime + 6000)/ 24000) + 1;

  const time = globalTime % 24000;

  const hours = (time / 1000) + 6;
  const minutes = Math.floor((hours - Math.floor(hours)) * 60);
  const hoursInt = Math.floor(hours) % 24;

  return {
    day,
    hour : {
      hours : hoursInt,
      minutes
    }
  }
}