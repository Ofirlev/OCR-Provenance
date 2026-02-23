export interface FormFill {
  id: string;
  source_file_path: string;
  source_file_hash: string;
  field_data_json: string;
  context: string | null;
  confidence_threshold: number | null;
  output_file_path: string | null;
  output_base64: string | null;
  fields_filled: string;
  fields_not_found: string;
  page_count: number | null;
  cost_cents: number | null;
  status: string;
  error_message: string | null;
  provenance_id: string;
  created_at: string;
}
