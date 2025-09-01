import { createClient } from "@supabase/supabase-js";

const URL = "https://yleazilhnpmvqgqdbujd.supabase.co";
const API_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlsZWF6aWxobnBtdnFncWRidWpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY2OTAwNjQsImV4cCI6MjA3MjI2NjA2NH0.WDsTTuQqDufHpiUdYRomrVoHRK4UiEg1f6mR72qS2Ss";

export const supabase = createClient(URL, API_KEY);
