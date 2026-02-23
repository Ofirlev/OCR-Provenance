export const EMBEDDING_MODEL = {
  name: 'nomic-embed-text-v1.5',
  version: '1.5.0',
  dimensions: 768,
} as const;

export interface Embedding {
  id: string;
  chunk_id: string | null;
  image_id: string | null;
  extraction_id: string | null;
  document_id: string;
  original_text: string;
  original_text_length: number;
  source_file_path: string;
  source_file_name: string;
  source_file_hash: string;
  page_number: number | null;
  page_range: string | null;
  character_start: number;
  character_end: number;
  chunk_index: number;
  total_chunks: number;
  model_name: string;
  model_version: string;
  task_type: 'search_document' | 'search_query';
  inference_mode: 'local';
  gpu_device: string;
  provenance_id: string;
  content_hash: string;
  created_at: string;
  generation_duration_ms: number | null;
  vector?: number[];
}
