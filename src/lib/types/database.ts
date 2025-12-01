export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          full_name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email?: string | null
          full_name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          full_name?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      daily_goals: {
        Row: {
          id: string
          user_id: string
          calories: number
          protein: number | null
          carbs: number | null
          fats: number | null
          start_date: string
          end_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          calories: number
          protein?: number | null
          carbs?: number | null
          fats?: number | null
          start_date: string
          end_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          calories?: number
          protein?: number | null
          carbs?: number | null
          fats?: number | null
          start_date?: string
          end_date?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      meals: {
        Row: {
          id: string
          user_id: string
          name: string
          meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
          calories: number
          protein: number | null
          carbs: number | null
          fats: number | null
          serving_size: string | null
          notes: string | null
          consumed_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
          calories: number
          protein?: number | null
          carbs?: number | null
          fats?: number | null
          serving_size?: string | null
          notes?: string | null
          consumed_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          meal_type?: 'breakfast' | 'lunch' | 'dinner' | 'snack'
          calories?: number
          protein?: number | null
          carbs?: number | null
          fats?: number | null
          serving_size?: string | null
          notes?: string | null
          consumed_at?: string
          created_at?: string
          updated_at?: string
        }
      }
      supplements: {
        Row: {
          id: string
          user_id: string
          name: string
          dosage: string
          unit: string | null
          frequency: string | null
          notes: string | null
          taken_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          dosage: string
          unit?: string | null
          frequency?: string | null
          notes?: string | null
          taken_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          dosage?: string
          unit?: string | null
          frequency?: string | null
          notes?: string | null
          taken_at?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
