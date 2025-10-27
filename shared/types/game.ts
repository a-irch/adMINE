export interface PlayerList {
    online: number;
    max: number;
    list: string[];
}
export interface GameHour {
    hours : number;
    minutes : number;
}
export interface GameTime {
    day: number; 
    hour : GameHour;
}