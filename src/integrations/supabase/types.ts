export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      ai_knowledge: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          file_name: string | null
          file_url: string | null
          id: string
          is_active: boolean
          scope: string
          source_type: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean
          scope?: string
          source_type?: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean
          scope?: string
          source_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_usage_log: {
        Row: {
          created_at: string
          id: string
          tool_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          tool_name?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          tool_name?: string
          user_id?: string
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          client_email: string | null
          client_name: string
          created_at: string
          id: string
          is_active: boolean
          key_hash: string
          last_used_at: string | null
          monthly_limit: number
          tool_limits: Json | null
          tools: string[]
        }
        ComputedFields: never
        Insert: {
          client_email?: string | null
          client_name: string
          created_at?: string
          id?: string
          is_active?: boolean
          key_hash: string
          last_used_at?: string | null
          monthly_limit?: number
          tool_limits?: Json | null
          tools?: string[]
        }
        Update: {
          client_email?: string | null
          client_name?: string
          created_at?: string
          id?: string
          is_active?: boolean
          key_hash?: string
          last_used_at?: string | null
          monthly_limit?: number
          tool_limits?: Json | null
          tools?: string[]
        }
        Relationships: []
      }
      api_rate_events: {
        Row: {
          created_at: string
          email: string | null
          id: string
          ip_hash: string
          kind: string
          tool: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          ip_hash: string
          kind: string
          tool?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          ip_hash?: string
          kind?: string
          tool?: string | null
        }
        Relationships: []
      }
      api_usage_log: {
        Row: {
          api_key_id: string
          created_at: string
          id: string
          tool_name: string
        }
        ComputedFields: never
        Insert: {
          api_key_id: string
          created_at?: string
          id?: string
          tool_name: string
        }
        Update: {
          api_key_id?: string
          created_at?: string
          id?: string
          tool_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_usage_log_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      automatic_cephalometry_access: {
        Row: {
          created_at: string
          email: string
          enabled: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          enabled?: boolean
        }
        Update: {
          created_at?: string
          email?: string
          enabled?: boolean
        }
        Relationships: []
      }
      checkup_questionnaires: {
        Row: {
          completed_at: string | null
          created_at: string
          current_section: string | null
          exam_date: string
          form_data: NonNullable<Json>
          id: string
          notes_data: NonNullable<Json>
          patient_birth_date: string | null
          patient_first_name: string
          patient_last_name: string
          patient_sex: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          current_section?: string | null
          exam_date?: string
          form_data?: NonNullable<Json>
          id?: string
          notes_data?: NonNullable<Json>
          patient_birth_date?: string | null
          patient_first_name?: string
          patient_last_name?: string
          patient_sex?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          current_section?: string | null
          exam_date?: string
          form_data?: NonNullable<Json>
          id?: string
          notes_data?: NonNullable<Json>
          patient_birth_date?: string | null
          patient_first_name?: string
          patient_last_name?: string
          patient_sex?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      consultation_downloads: {
        Row: {
          api_key_id: string | null
          consultation_type: string | null
          created_at: string
          download_count: number
          expires_at: string
          file_name: string
          file_path: string
          id: string
          last_downloaded_at: string | null
          max_downloads: number
          recipient_email: string
          token: string
        }
        ComputedFields: never
        Insert: {
          api_key_id?: string | null
          consultation_type?: string | null
          created_at?: string
          download_count?: number
          expires_at: string
          file_name: string
          file_path: string
          id?: string
          last_downloaded_at?: string | null
          max_downloads?: number
          recipient_email: string
          token: string
        }
        Update: {
          api_key_id?: string | null
          consultation_type?: string | null
          created_at?: string
          download_count?: number
          expires_at?: string
          file_name?: string
          file_path?: string
          id?: string
          last_downloaded_at?: string | null
          max_downloads?: number
          recipient_email?: string
          token?: string
        }
        Relationships: []
      }
      consultation_requests: {
        Row: {
          attachments: NonNullable<Json>
          created_at: string
          id: string
          notes: string | null
          status: string
          updated_at: string
          user_email: string
          user_full_name: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          created_at?: string
          id?: string
          notes?: string | null
          status?: string
          updated_at?: string
          user_email: string
          user_full_name?: string | null
          user_id: string
        }
        Update: {
          attachments?: NonNullable<Json>
          created_at?: string
          id?: string
          notes?: string | null
          status?: string
          updated_at?: string
          user_email?: string
          user_full_name?: string | null
          user_id?: string
        }
        Relationships: []
      }
      course_access_overrides: {
        Row: {
          created_at: string
          edition_id: string
          granted: boolean
          id: string
          user_email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          edition_id: string
          granted?: boolean
          id?: string
          user_email: string
        }
        Update: {
          created_at?: string
          edition_id?: string
          granted?: boolean
          id?: string
          user_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_access_overrides_edition_id_fkey"
            columns: ["edition_id"]
            isOneToOne: false
            referencedRelation: "course_editions"
            referencedColumns: ["id"]
          },
        ]
      }
      course_editions: {
        Row: {
          agenda: string | null
          cover_image_url: string | null
          created_at: string
          date: string
          description: string | null
          id: string
          location: string | null
          long_description: string | null
          max_participants: number | null
          objectives: string | null
          price: string | null
          status: string
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          agenda?: string | null
          cover_image_url?: string | null
          created_at?: string
          date: string
          description?: string | null
          id?: string
          location?: string | null
          long_description?: string | null
          max_participants?: number | null
          objectives?: string | null
          price?: string | null
          status?: string
          title: string
          type?: string
        }
        Update: {
          agenda?: string | null
          cover_image_url?: string | null
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          location?: string | null
          long_description?: string | null
          max_participants?: number | null
          objectives?: string | null
          price?: string | null
          status?: string
          title?: string
          type?: string
        }
        Relationships: []
      }
      course_materials: {
        Row: {
          created_at: string
          description: string | null
          edition_id: string
          external_url: string | null
          file_name: string
          file_path: string | null
          file_size: number | null
          id: string
          material_type: string
          module_id: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          edition_id: string
          external_url?: string | null
          file_name: string
          file_path?: string | null
          file_size?: number | null
          id?: string
          material_type?: string
          module_id?: string | null
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          edition_id?: string
          external_url?: string | null
          file_name?: string
          file_path?: string | null
          file_size?: number | null
          id?: string
          material_type?: string
          module_id?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "course_materials_edition_id_fkey"
            columns: ["edition_id"]
            isOneToOne: false
            referencedRelation: "course_editions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_materials_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      course_media: {
        Row: {
          caption: string | null
          created_at: string
          edition_id: string
          id: string
          media_type: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          edition_id: string
          id?: string
          media_type: string
          sort_order?: number
          url: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          edition_id?: string
          id?: string
          media_type?: string
          sort_order?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_media_edition_id_fkey"
            columns: ["edition_id"]
            isOneToOne: false
            referencedRelation: "course_editions"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          created_at: string
          description: string | null
          edition_id: string
          id: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          edition_id: string
          id?: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          edition_id?: string
          id?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_edition_id_fkey"
            columns: ["edition_id"]
            isOneToOne: false
            referencedRelation: "course_editions"
            referencedColumns: ["id"]
          },
        ]
      }
      course_registrations: {
        Row: {
          confirmed: boolean
          created_at: string
          edition_id: string
          email: string
          full_name: string
          id: string
          newsletter_consent: boolean
          notes: string | null
          phone: string | null
          registered_by: string | null
        }
        ComputedFields: never
        Insert: {
          confirmed?: boolean
          created_at?: string
          edition_id: string
          email: string
          full_name: string
          id?: string
          newsletter_consent?: boolean
          notes?: string | null
          phone?: string | null
          registered_by?: string | null
        }
        Update: {
          confirmed?: boolean
          created_at?: string
          edition_id?: string
          email?: string
          full_name?: string
          id?: string
          newsletter_consent?: boolean
          notes?: string | null
          phone?: string | null
          registered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_registrations_edition_id_fkey"
            columns: ["edition_id"]
            isOneToOne: false
            referencedRelation: "course_editions"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      invitations: {
        Row: {
          accepted_at: string | null
          api_key_id: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string | null
          monthly_limit: number
          note: string | null
          status: string
          token: string
          tool_limits: NonNullable<Json>
          tools: string[]
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          api_key_id?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          monthly_limit?: number
          note?: string | null
          status?: string
          token: string
          tool_limits?: NonNullable<Json>
          tools?: string[]
        }
        Update: {
          accepted_at?: string | null
          api_key_id?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          monthly_limit?: number
          note?: string | null
          status?: string
          token?: string
          tool_limits?: NonNullable<Json>
          tools?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "invitations_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_materials: {
        Row: {
          allowed_plans: Database["public"]["Enums"]["subscription_plan"][]
          article_content: string | null
          content_type: Database["public"]["Enums"]["material_content_type"]
          created_at: string
          created_by: string | null
          description: string | null
          file_mime: string | null
          file_path: string | null
          file_size: number | null
          id: string
          is_published: boolean
          section_id: string
          sort_order: number
          title: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          allowed_plans?: Database["public"]["Enums"]["subscription_plan"][]
          article_content?: string | null
          content_type: Database["public"]["Enums"]["material_content_type"]
          created_at?: string
          created_by?: string | null
          description?: string | null
          file_mime?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          is_published?: boolean
          section_id: string
          sort_order?: number
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          allowed_plans?: Database["public"]["Enums"]["subscription_plan"][]
          article_content?: string | null
          content_type?: Database["public"]["Enums"]["material_content_type"]
          created_at?: string
          created_by?: string | null
          description?: string | null
          file_mime?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          is_published?: boolean
          section_id?: string
          sort_order?: number
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_materials_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "material_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      material_sections: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      mila_consultations: {
        Row: {
          completed_at: string | null
          created_at: string
          document_storage_path: string | null
          email_sent: boolean | null
          error_code: string | null
          error_message: string | null
          filename: string | null
          id: string
          mind_patient_id: string | null
          professional_email: string
          request_id: string | null
          source: string
          status: string
          token_id: string | null
          tool: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          document_storage_path?: string | null
          email_sent?: boolean | null
          error_code?: string | null
          error_message?: string | null
          filename?: string | null
          id?: string
          mind_patient_id?: string | null
          professional_email: string
          request_id?: string | null
          source?: string
          status?: string
          token_id?: string | null
          tool: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          document_storage_path?: string | null
          email_sent?: boolean | null
          error_code?: string | null
          error_message?: string | null
          filename?: string | null
          id?: string
          mind_patient_id?: string | null
          professional_email?: string
          request_id?: string | null
          source?: string
          status?: string
          token_id?: string | null
          tool?: string
        }
        Relationships: [
          {
            foreignKeyName: "mila_consultations_token_id_fkey"
            columns: ["token_id"]
            isOneToOne: false
            referencedRelation: "mind_extension_tokens"
            referencedColumns: ["id"]
          },
        ]
      }
      mind_activation_codes: {
        Row: {
          active: boolean
          code_hash: string
          created_at: string
          expires_at: string | null
          id: string
          max_activations: number
          note: string | null
          professional_email: string
          professional_first_name: string
          professional_last_name: string
          studio_label: string
          updated_at: string
          used_activations: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          code_hash: string
          created_at?: string
          expires_at?: string | null
          id?: string
          max_activations?: number
          note?: string | null
          professional_email: string
          professional_first_name: string
          professional_last_name: string
          studio_label: string
          updated_at?: string
          used_activations?: number
        }
        Update: {
          active?: boolean
          code_hash?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          max_activations?: number
          note?: string | null
          professional_email?: string
          professional_first_name?: string
          professional_last_name?: string
          studio_label?: string
          updated_at?: string
          used_activations?: number
        }
        Relationships: []
      }
      mind_companion_installations: {
        Row: {
          activation_code_id: string | null
          active: boolean
          created_at: string
          device_label: string
          id: string
          last_seen_at: string | null
          professional_email: string
          professional_first_name: string
          professional_last_name: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          activation_code_id?: string | null
          active?: boolean
          created_at?: string
          device_label: string
          id?: string
          last_seen_at?: string | null
          professional_email: string
          professional_first_name: string
          professional_last_name: string
          token_hash: string
        }
        Update: {
          activation_code_id?: string | null
          active?: boolean
          created_at?: string
          device_label?: string
          id?: string
          last_seen_at?: string | null
          professional_email?: string
          professional_first_name?: string
          professional_last_name?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "mind_companion_installations_activation_code_id_fkey"
            columns: ["activation_code_id"]
            isOneToOne: false
            referencedRelation: "mind_activation_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      mind_extension_tokens: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          label: string
          last_used_at: string | null
          notes: string | null
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          last_used_at?: string | null
          notes?: string | null
          token_hash: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          last_used_at?: string | null
          notes?: string | null
          token_hash?: string
        }
        Relationships: []
      }
      newsletter_consents: {
        Row: {
          consented_at: string
          created_at: string
          email: string
          id: string
          source: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          consented_at?: string
          created_at?: string
          email: string
          id?: string
          source?: string
          user_id?: string | null
        }
        Update: {
          consented_at?: string
          created_at?: string
          email?: string
          id?: string
          source?: string
          user_id?: string | null
        }
        Relationships: []
      }
      patient_screenings: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          score: number
          source: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          score?: number
          source?: string | null
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          score?: number
          source?: string | null
        }
        Relationships: []
      }
      posturographic_checkups: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          exam_date: string
          id: string
          patient_first_name: string
          patient_last_name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          exam_date?: string
          id?: string
          patient_first_name: string
          patient_last_name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          exam_date?: string
          id?: string
          patient_first_name?: string
          patient_last_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tool_feedback: {
        Row: {
          created_at: string
          feedback: string
          id: string
          is_active: boolean
          submitted_by: string
          submitted_by_email: string | null
          tool_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback: string
          id?: string
          is_active?: boolean
          submitted_by: string
          submitted_by_email?: string | null
          tool_name: string
        }
        Update: {
          created_at?: string
          feedback?: string
          id?: string
          is_active?: boolean
          submitted_by?: string
          submitted_by_email?: string | null
          tool_name?: string
        }
        Relationships: []
      }
      user_ai_credits: {
        Row: {
          created_at: string
          credits: number
          granted_by: string | null
          note: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits?: number
          granted_by?: string | null
          note?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credits?: number
          granted_by?: string | null
          note?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_plans: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          plan: Database["public"]["Enums"]["subscription_plan"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          plan?: Database["public"]["Enums"]["subscription_plan"]
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          plan?: Database["public"]["Enums"]["subscription_plan"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_list_ai_credits: {
        Args: Record<PropertyKey, never>
        Returns: {
          credits: number
          email: string
          note: string
          updated_at: string
          user_id: string
        }[]
      }
      admin_list_user_plans: {
        Args: Record<PropertyKey, never>
        Returns: {
          assigned_at: string
          email: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          user_id: string
        }[]
      }
      admin_set_ai_credits: {
        Args: { _credits: number; _email: string; _note?: string }
        Returns: number
      }
      admin_set_user_plan: {
        Args: {
          _email: string
          _plan: Database["public"]["Enums"]["subscription_plan"]
        }
        Returns: string
      }
      api_rate_check_ip: { Args: { _ip_hash: string }; Returns: boolean }
      api_rate_reserve_daily: {
        Args: {
          _email: string
          _ip_hash: string
          _limit: number
          _tool: string
        }
        Returns: boolean
      }
      can_use_automatic_cephalometry: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      consume_ai_consultation: { Args: { _user_id: string }; Returns: Json }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_active_ai_knowledge: {
        Args: { _scope: string }
        Returns: {
          content: string
          scope: string
          title: string
        }[]
      }
      get_ai_allowance: { Args: { _user_id: string }; Returns: Json }
      get_api_key_monthly_usage: {
        Args: { _api_key_id: string; _tool_name: string }
        Returns: number
      }
      get_auth_email: { Args: Record<PropertyKey, never>; Returns: string }
      get_monthly_ai_usage: {
        Args: { _tool_name: string; _user_id: string }
        Returns: number
      }
      get_tool_feedback: {
        Args: { _tool_name: string }
        Returns: {
          created_at: string
          feedback: string
        }[]
      }
      get_user_id_by_email: { Args: { _email: string }; Returns: string }
      get_user_plan: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["subscription_plan"]
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_course_access: {
        Args: { _edition_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      user_can_access_material: {
        Args: { _material_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      material_content_type: "video_link" | "video_upload" | "pdf" | "article"
      subscription_plan: "base" | "pro" | "platinum"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      material_content_type: ["video_link", "video_upload", "pdf", "article"],
      subscription_plan: ["base", "pro", "platinum"],
    },
  },
} as const
