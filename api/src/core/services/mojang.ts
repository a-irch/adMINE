import type { VersionManifest } from '@admine/shared/types/mojang'
import logger from '../../config/logger';

export class MojangService {
    private static readonly MOJANG_MANIFEST_URL = "https://piston-meta.mojang.com/mc/game/version_manifest_v2.json";
    private readonly firstStableRelease : Date = new Date("2014-04-14T13:29:23+00:00")

    public async getVersions () : Promise<VersionManifest> {
        try {
            const response = await fetch(MojangService.MOJANG_MANIFEST_URL);

            if (!response.ok) throw new Error("Cannot fetch mojang manifest");
            const data = await response.json() as VersionManifest;

            return {
                latest : data.latest, 
                versions : data.versions.filter(v => {
                    return (v.type === 'release' || v.type === 'snapshot') && (new Date(v.releaseTime) >= this.firstStableRelease);
                }).map(v => ({
                    id: v.id,
                    releaseTime: v.releaseTime, 
                    type: v.type,
                    url: v.url 
                }))
            }
        } catch (error: any) {
            logger.error("Failed to fetch Mojang manifest", error.message);
            throw new Error("Could not fetch Minecraft versions list");
        }
    }

    public async getServerJarUrl(url : string) {
        try {
            const response = await fetch(url);

            if (!response.ok) throw new Error("Failed to fetch version details");
            
            const details = await response.json();
            
            if (!details.downloads.server.url) {
                throw new Error(`No server jar available at this URL`);
            }

            return details.downloads.server.url;

        } catch (error : any) {
            logger.error(`Failed to extract jar URL from ${url}`, error.message);
            throw error;
        }
    }
}