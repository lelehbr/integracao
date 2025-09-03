import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "hhttps://gcwcuduiyofrmucqsugg.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2N1ZHVpeW9mcm11Y3FzdWdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5MTk3OTIsImV4cCI6MjA3MjQ5NTc5Mn0.atQSm7L91Xsj6DJtsGXJrapB-jtcZHQ_2XxN8YhgIxs";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);