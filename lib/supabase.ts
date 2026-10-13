import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ibcniuyrlimzglaaeeir.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImliY25pdXlybGltemdsc2FlZWlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEyMzMyOTcsImV4cCI6MjEwNjgwOTI5N30.Yrzu_cX8MUlG0xEVuAbKQtN3GV4k1XhFrmb3oBx8wJU'

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
  global: {
    headers: { 'x-application-name': 'qr-menu-dz' },
  },
})