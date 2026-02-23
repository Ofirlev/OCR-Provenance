export type DocumentStatus = 'pending' | 'processing' | 'complete' | 'failed';

export interface Document {
  id: string;
  file_path: string;
  file_name: string;
  file_hash: string;
  file_size: number;
  file_type: string;
  status: DocumentStatus;
  page_count: number | null;
  provenance_id: string;
  created_at: string;
  modified_at: string | null;
  ocr_completed_at: string | null;
  error_message: string | null;
  doc_title: string | null;
  doc_author: string | null;
  doc_subject: string | null;
  datalab_file_id: string | null;
}

export interface OCRResult {
  id: string;
  provenance_id: string;
  document_id: string;
  extracted_text: string;
  text_length: number;
  datalab_request_id: string;
  datalab_mode: 'fast' | 'balanced' | 'accurate';
  parse_quality_score: number | null;
  page_count: number;
  cost_cents: number | null;
  content_hash: string;
  processing_started_at: string;
  processing_completed_at: string;
  processing_duration_ms: number;
  json_blocks: string | null;
  extras_json: string | null;
}

export interface PageOffset {
  page: number;
  charStart: number;
  charEnd: number;
}
