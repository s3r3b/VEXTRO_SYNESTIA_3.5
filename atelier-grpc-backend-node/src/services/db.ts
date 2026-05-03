import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

// STEP 1: Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// STEP 1: Auth verification
export async function verifyUserSession(token: string) {
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) throw new Error("Unauthenticated");
  return user;
}

// STEP 3: TS Schema representations
export interface Notebook {
  id: string; // UUID
  user_id: string; // UUID
  title: string;
  updated_at: number;
}

export interface Page {
  id: string; // UUID
  notebook_id: string; // UUID
  storage_path: string; // .page binary path
  order_index: number;
}

// STEP 4: Async saving of metadata
export async function saveNotebookSnapshot(notebookId: string, userId: string, title: string) {
  const { data, error } = await supabase
    .from('notebooks')
    .upsert({ id: notebookId, user_id: userId, title, updated_at: Date.now() })
    .select();
    
  if (error) throw error;
  return data;
}

// STEP 5: Audio-Sync Storage (Database linking)
export async function linkAudioSession(notebookId: string, sessionId: string, audioS3Path: string) {
  const { data, error } = await supabase
    .from('audio_sessions')
    .insert({ notebook_id: notebookId, session_id: sessionId, media_path: `media/${audioS3Path}` });
    
  if (error) throw error;
  return data;
}
