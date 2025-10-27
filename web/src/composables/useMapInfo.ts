import type { BytesValue } from "@admine/shared/types/server";
import { config } from "../../project_config";
import {formatBytes} from '@admine/shared/utils/format.ts'

const API_URL = config.API_URL;

export const useMapInfo = () : {
    fetchMapSize : () => Promise<BytesValue>
} => {
    const fetchMapSize = async () : Promise<BytesValue> => {
        const response = await fetch(config.API_URL + '/server/size');

        if (!response.ok) {
            throw new Error(`Error while fetching map size : ${response.statusText}`);
        }

        const data: { size: number } = await response.json();

        return formatBytes(data.size);
    }

    return {
        fetchMapSize
    };
}