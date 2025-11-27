import { httpClient } from "./httpClient";

export const instanceAPI = {
    getCurrent : () => httpClient("/instance/current"),
    getVersions : () => httpClient("/instance/versions"),
    getInstanceById : (id : number) => httpClient(`/instance/${id}/details`),
    getInstance : () => httpClient("/instance"),
    deleteInstance : (id : number, cleanFolder? : boolean) => httpClient("/instance", {
        method : "DELETE",
        body : JSON.stringify({id, cleanFolder})
    }),
    addInstance : (datas : {
        name : string,
        folder : string,
        version : string,
        url : string,
        releaseTime : string,
        initRam : number,
        maxRam : number
    }) => httpClient("/instance", {
        method : "POST", 
        body : JSON.stringify(datas)
    }),
    setInstance : (id : number) => httpClient(`/instance/${id}/select`, {
        method : "POST"
    }),
    acceptEULA : (id : number) => httpClient(`/instance/${id}/eula`, {
        method : "POST"
    }),
}