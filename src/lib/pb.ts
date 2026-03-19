import PocketBase from "pocketbase";

const PB_URL = import.meta.env.VITE_PB_URL || "http://144.126.200.1:8090";

const pb = new PocketBase(PB_URL);

export default pb;
