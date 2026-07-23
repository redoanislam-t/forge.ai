export interface Database {
  public: {
    Tables: {
      businesses: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          industry: string | null;
          country: string | null;
          budget: string | null;
          positioning: string | null;
          channel: string | null;
          competitors: string[] | null;
          goals: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          industry?: string | null;
          country?: string | null;
          budget?: string | null;
          positioning?: string | null;
          channel?: string | null;
          competitors?: string[] | null;
          goals?: string[] | null;
        };
        Update: {
          name?: string;
          industry?: string | null;
          country?: string | null;
          budget?: string | null;
          positioning?: string | null;
          channel?: string | null;
          competitors?: string[] | null;
          goals?: string[] | null;
        };
      };
      brand_dna: {
        Row: {
          id: string;
          business_id: string;
          mission: string | null;
          vision: string | null;
          values: string[] | null;
          target_audience: string | null;
          customer_persona: Record<string, unknown> | null;
          brand_voice: string | null;
          brand_personality: string[] | null;
          usp: string | null;
          competitor_analysis: Record<string, unknown> | null;
          positioning: string | null;
          swot: Record<string, unknown> | null;
          business_summary: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          mission?: string | null;
          vision?: string | null;
          values?: string[] | null;
          target_audience?: string | null;
          customer_persona?: Record<string, unknown> | null;
          brand_voice?: string | null;
          brand_personality?: string[] | null;
          usp?: string | null;
          competitor_analysis?: Record<string, unknown> | null;
          positioning?: string | null;
          swot?: Record<string, unknown> | null;
          business_summary?: string | null;
        };
        Update: Partial<Database['public']['Tables']['brand_dna']['Insert']>;
      };
      brand_identity: {
        Row: {
          id: string;
          business_id: string;
          logo_concepts: Record<string, unknown> | null;
          typography: Record<string, unknown> | null;
          color_palette: string[] | null;
          icon_style: string | null;
          illustration_style: string | null;
          photography_direction: string | null;
          brand_patterns: string | null;
          visual_language: string | null;
          brand_guidelines: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          logo_concepts?: Record<string, unknown> | null;
          typography?: Record<string, unknown> | null;
          color_palette?: string[] | null;
          icon_style?: string | null;
          illustration_style?: string | null;
          photography_direction?: string | null;
          brand_patterns?: string | null;
          visual_language?: string | null;
          brand_guidelines?: string | null;
        };
        Update: Partial<Database['public']['Tables']['brand_identity']['Insert']>;
      };
      toolkit_documents: {
        Row: {
          id: string;
          business_id: string;
          doc_type: string;
          title: string;
          data: Record<string, unknown> | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          doc_type: string;
          title: string;
          data?: Record<string, unknown> | null;
        };
        Update: Partial<Database['public']['Tables']['toolkit_documents']['Insert']>;
      };
      ai_conversations: {
        Row: {
          id: string;
          business_id: string | null;
          user_id: string;
          specialist: string;
          messages: Record<string, unknown>[] | null;
          agency_mode: boolean | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          business_id?: string | null;
          specialist: string;
          messages?: Record<string, unknown>[] | null;
          agency_mode?: boolean | null;
        };
        Update: Partial<Database['public']['Tables']['ai_conversations']['Insert']>;
      };
      ai_memory: {
        Row: {
          id: string;
          business_id: string;
          memory_key: string;
          memory_value: string | null;
          category: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          memory_key: string;
          memory_value?: string | null;
          category?: string;
        };
        Update: {
          memory_value?: string | null;
          category?: string;
        };
      };
      activity_history: {
        Row: {
          id: string;
          user_id: string;
          business_id: string | null;
          module: string;
          specialist: string | null;
          summary: string;
          status: string;
          conversation_id: string | null;
          pinned: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          business_id?: string | null;
          module: string;
          specialist?: string | null;
          summary: string;
          status?: string;
          conversation_id?: string | null;
          pinned?: boolean;
        };
        Update: {
          pinned?: boolean;
          status?: string;
        };
      };
      growth_scores: {
        Row: {
          id: string;
          business_id: string;
          brand_score: number;
          marketing_score: number;
          seo_score: number;
          consistency_score: number;
          weekly_tasks: Record<string, unknown>[] | null;
          monthly_goals: Record<string, unknown>[] | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          brand_score: number;
          marketing_score: number;
          seo_score: number;
          consistency_score: number;
          weekly_tasks?: Record<string, unknown>[] | null;
          monthly_goals?: Record<string, unknown>[] | null;
        };
        Update: Partial<Database['public']['Tables']['growth_scores']['Insert']>;
      };
    };
  };
}

export type Business = Database['public']['Tables']['businesses']['Row'];
export type BrandDNA = Database['public']['Tables']['brand_dna']['Row'];
export type BrandIdentity = Database['public']['Tables']['brand_identity']['Row'];
export type ToolkitDocument = Database['public']['Tables']['toolkit_documents']['Row'];
export type AIConversation = Database['public']['Tables']['ai_conversations']['Row'];
export type AIMemory = Database['public']['Tables']['ai_memory']['Row'];
export type ActivityHistory = Database['public']['Tables']['activity_history']['Row'];
export type GrowthScore = Database['public']['Tables']['growth_scores']['Row'];
