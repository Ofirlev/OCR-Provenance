export interface TextDiffOperation {
  type: 'insert' | 'delete' | 'equal';
  text: string;
  doc1_offset: number;
  doc2_offset: number;
  line_count: number;
}

export interface TextDiffResult {
  operations: TextDiffOperation[];
  insertions: number;
  deletions: number;
  unchanged: number;
  similarity_ratio: number;
  doc1_length: number;
  doc2_length: number;
  total_operations?: number;
  truncated?: boolean;
}

export interface StructuralDiff {
  doc1_page_count: number | null;
  doc2_page_count: number | null;
  doc1_chunk_count: number | null;
  doc2_chunk_count: number | null;
  doc1_text_length: number | null;
  doc2_text_length: number | null;
  doc1_quality_score: number | null;
  doc2_quality_score: number | null;
  doc1_ocr_mode: string | null;
  doc2_ocr_mode: string | null;
}

export interface Comparison {
  id: string;
  document_id_1: string;
  document_id_2: string;
  similarity_ratio: number;
  text_diff_json: string | null;
  structural_diff_json: string | null;
  summary: string | null;
  content_hash: string;
  provenance_id: string;
  created_at: string;
  processing_duration_ms: number | null;
}
