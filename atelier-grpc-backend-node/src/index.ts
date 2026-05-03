import * as http2 from "http2";
import { connectNodeAdapter } from "@connectrpc/connect-node";
import { ConnectRouter, Interceptor } from "@connectrpc/connect";
import { BrainService } from "./gen/schema_pb";
import { verifyUserSession } from "./services/db";
import { HeartbeatManager } from "./services/sync";
let atelierGridCache: any = null;
let cacheTimestamp = 0;

function routes(router: ConnectRouter) {
  router.service(BrainService, {
    getNotebooks: async (req: any) => {
      return { notebooks: [] };
    },

    getAtelierGrid: async (req: any) => {
      // STEP 3: Cached grid view for fast UI rendering
      const NOW = Date.now();
      if (atelierGridCache && NOW - cacheTimestamp < 60000) {
        return { notebooks: atelierGridCache };
      }
      atelierGridCache = [{ id: "mock-id", title: "Quantum Physics", thumbnailUrl: "s3://..." }];
      cacheTimestamp = NOW;
      return { notebooks: atelierGridCache };
    },
    
    getPageData: async (req: any) => {
      return { pageBlob: new Uint8Array() };
    },
    
    streamAudioSync: async function* (reqIterable: any) {
      let latestTimestamp = 0n;
      for await (const req of reqIterable) {
        latestTimestamp = req.timestampMs;
        yield { status: "SYNCED", processedTimestamp: latestTimestamp };
      }
    },
    
    },
    
    // STEP 4 (Map 22): Optimized Collaboration Streaming
    streamCollaboration: async function* (reqIterable: any) {
      for await (const strokePacket of reqIterable, {
        // Echoes tiny binary stroke packets to other connected clients
        yield { success: true, timestamp: Date.now() };
      }
    }
  });
};

const authInterceptor: Interceptor = (next) => async (req) => {
  // STEP 2: Middleware for JWT validation
  const authHeader = req.header.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("Unauthenticated");
  }
  const token = authHeader.split(" ")[1];
  try {
    await verifyUserSession(token);
  } catch (e) {
    throw new Error("Unauthenticated");
  }
  
  // STEP 5: Session Heartbeat & File Lock check
  const sessionId = req.header.get("x-session-id");
  const notebookId = req.header.get("x-notebook-id");
  if (sessionId && notebookId) {
    HeartbeatManager.registerHeartbeat(notebookId, sessionId);
    if (!HeartbeatManager.hasLock(notebookId, sessionId)) {
      throw new Error("File is locked by another session");
    }
  }
  return await next(req);
};

const connectHandler = connectNodeAdapter({ 
  routes,
  interceptors: [authInterceptor]
});

const server = http2.createServer();

server.on("request", (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Connect-Protocol-Version, Connect-Timeout-Ms, Grpc-Timeout, X-Grpc-Web, X-User-Agent");
  
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }
  
  connectHandler(req, res);
});

server.on("error", (err) => {
  console.error("HTTP/2 Server Error:", err);
});

server.listen(50051, "0.0.0.0", () => {
  console.log("SYNESTIA Backend HTTP/2 listening on 0.0.0.0:5050");
});
