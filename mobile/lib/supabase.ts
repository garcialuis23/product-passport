import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qpyaurlxcghncirlrvkj.supabase.co' 
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFweWF1cmx4Y2dobmNpcmxydmtqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1ODE3MzYsImV4cCI6MjA4NDE1NzczNn0.V5rYWOUqWngGeIL7wJo1lvKIoMUoap5hn2uilzMgDjQ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})