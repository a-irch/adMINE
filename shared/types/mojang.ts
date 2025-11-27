export interface VersionManifest {
    latest : {release : string; snapshot : string}
    versions : Version[]
}

export interface Version {
    id : string,
    type : Type,
    url : string, 
    time? : string, 
    releaseTime : string,
    sha1? : string,
    complianceLevel? : number
}

type Type = "release" | "snapshot" | "old_beta" | "old_alpha" 