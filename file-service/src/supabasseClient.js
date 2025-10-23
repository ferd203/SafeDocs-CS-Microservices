
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

// Crée le client Supabase
export const supabase = createClient(
  process.env.SUPABASE_URL,  // URL de ton projet Supabase
  process.env.SUPABASE_KEY   // Clé API Supabase (service_role ou anon selon usage)
);
