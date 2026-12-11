import { createClient } from "@base44/sdk";
import { getAppParams } from "@/lib/app-params";

const { appId, token, functionsVersion, appBaseUrl } = getAppParams();

// On Base44 hosting the API is same-origin (""). A build hosted elsewhere (GitHub Pages) sets VITE_BASE44_SERVER_URL.
export const base44 = createClient({ appId, token: token ?? undefined, functionsVersion, serverUrl: import.meta.env.VITE_BASE44_SERVER_URL || "", appBaseUrl });
