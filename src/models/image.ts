export type VLMStatus = 'pending' | 'processing' | 'complete' | 'failed';

export interface VLMStructuredData {
  [key: string]: unknown;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Dimensions {
  width: number;
  height: number;
}

export interface ImageReference {
  id: string;
  document_id: string;
  ocr_result_id: string;
  page_number: number;
  bounding_box: BoundingBox;
  image_index: number;
  format: string;
  dimensions: Dimensions;
  extracted_path: string | null;
  file_size: number | null;
  vlm_status: VLMStatus;
  vlm_description: string | null;
  vlm_structured_data: VLMStructuredData | null;
  vlm_embedding_id: string | null;
  vlm_model: string | null;
  vlm_confidence: number | null;
  vlm_processed_at: string | null;
  vlm_tokens_used: number | null;
  context_text: string | null;
  provenance_id: string | null;
  created_at: string;
  error_message: string | null;
  block_type: string | null;
  is_header_footer: boolean;
  content_hash: string | null;
}

export type CreateImageReference = Omit<
  ImageReference,
  | 'id'
  | 'created_at'
  | 'vlm_status'
  | 'vlm_description'
  | 'vlm_structured_data'
  | 'vlm_embedding_id'
  | 'vlm_model'
  | 'vlm_confidence'
  | 'vlm_processed_at'
  | 'vlm_tokens_used'
  | 'error_message'
>;

export interface VLMResult {
  description: string;
  structuredData: VLMStructuredData | null;
  embeddingId: string | null;
  model: string;
  confidence: number | null;
  tokensUsed: number | null;
}

export interface ExtractedImage {
  page: number;
  bbox: BoundingBox;
  index: number;
  format: string;
  width: number;
  height: number;
  path: string;
  size: number | null;
}

export interface ImageExtractionOptions {
  outputDir: string;
  minSize?: number;
  maxImages?: number;
}

export interface ImageStats {
  total: number;
  processed: number;
  pending: number;
  processing: number;
  failed: number;
}
