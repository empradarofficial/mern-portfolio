export type ContactRow = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  subject: string;
  message: string;
  created_at: string;
};

export type ContactInsert = {
  name: string;
  email: string;
  company?: string | null;
  subject: string;
  message: string;
};

export type Database = {
  public: {
    Tables: {
      contact: {
        Row: ContactRow;
        Insert: ContactInsert;
        Update: Partial<ContactInsert>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
