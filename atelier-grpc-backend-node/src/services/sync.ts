import { supabase } from './db';

// STEP 3: Conflict Resolution
export async function resolveConflict(notebookId: string, clientTimestamp: number) {
  const { data, error } = await supabase.from('notebooks').select('updated_at').eq('id', notebookId).single();
  
  if (error || !data) throw new Error("Notebook not found");

  if (clientTimestamp > data.updated_at) {
    // Client has newer data, proceed to save (return true for resolution)
    return true;
  }
  // Server has newer data, reject client data
  return false;
}

// STEP 5: Session Heartbeat and File Locks
export class HeartbeatManager {
  private static locks = new Map<string, { sessionId: string, lastHeartbeat: number }>();

  static registerHeartbeat(notebookId: string, sessionId: string) {
    const NOW = Date.now();
    const currentLock = this.locks.get(notebookId);
    
    // If no lock or lock expired (e.g., 30 seconds), take the lock
    if (!currentLock || NOW - currentLock.lastHeartbeat > 30000) {
      this.locks.set(notebookId, { sessionId, lastHeartbeat: NOW });
    } else if (currentLock.sessionId === sessionId) {
      // Renew lock
      currentLock.lastHeartbeat = NOW;
    }
  }

  static hasLock(notebookId: string, sessionId: string) {
    const lock = this.locks.get(notebookId);
    if (!lock) return true;
    return lock.sessionId === sessionId;
  }
}
