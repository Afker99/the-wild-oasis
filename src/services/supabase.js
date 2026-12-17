import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://igjdgndxipqvvewwotfm.supabase.co";

// Create a single supabase client for interacting with your database
const supabase = createClient(
  supabaseUrl,
  "sb_publishable_8IndZFJNuXTbXOxSEy9O8w_RKkW3CvG",
);

export default supabase;
