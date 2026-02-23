export enum ProvenanceType {
  DOCUMENT = 'DOCUMENT',
  OCR_RESULT = 'OCR_RESULT',
  CHUNK = 'CHUNK',
  IMAGE = 'IMAGE',
  VLM_DESCRIPTION = 'VLM_DESCRIPTION',
  EXTRACTION = 'EXTRACTION',
  FORM_FILL = 'FORM_FILL',
  COMPARISON = 'COMPARISON',
  CLUSTERING = 'CLUSTERING',
  EMBEDDING = 'EMBEDDING',
}

export type SourceType =
  | 'FILE'
  | 'OCR'
  | 'CHUNKING'
  | 'IMAGE_EXTRACTION'
  | 'VLM'
  | 'VLM_DEDUP'
  | 'EMBEDDING'
  | 'EXTRACTION'
  | 'FORM_FILL'
  | 'COMPARISON'
  | 'CLUSTERING'
  | 'ENTITY_EXTRACTION'
  | 'KNOWLEDGE_GRAPH'
  | 'CORPUS_INTELLIGENCE';

export interface ProvenanceLocation {
  type?: string;
  source_type?: string;
  page_number?: number;
  page_range?: string;
  character_start?: number;
  character_end?: number;
  chunk_index?: number;
  total_chunks?: number;
  document_id?: string;
  ocr_result_id?: string;
  image_id?: string;
  bounding_box?: { x: number; y: number; width: number; height: number };
  image_index?: number;
}

export const PROVENANCE_CHAIN_DEPTH: Record<ProvenanceType, number> = {
  [ProvenanceType.DOCUMENT]: 0,
  [ProvenanceType.OCR_RESULT]: 1,
  [ProvenanceType.CHUNK]: 2,
  [ProvenanceType.IMAGE]: 2,
  [ProvenanceType.VLM_DESCRIPTION]: 3,
  [ProvenanceType.EXTRACTION]: 2,
  [ProvenanceType.FORM_FILL]: 1,
  [ProvenanceType.COMPARISON]: 2,
  [ProvenanceType.CLUSTERING]: 1,
  [ProvenanceType.EMBEDDING]: 3,
};

export interface ProvenanceRecord {
  id: string;
  type: ProvenanceType;
  created_at: string;
  processed_at: string;
  source_file_created_at: string | null;
  source_file_modified_at: string | null;
  source_type: SourceType;
  source_path: string | null;
  source_id: string | null;
  root_document_id: string;
  location: ProvenanceLocation | null;
  content_hash: string;
  input_hash: string | null;
  file_hash: string | null;
  processor: string;
  processor_version: string;
  processing_params: Record<string, unknown>;
  processing_duration_ms: number | null;
  processing_quality_score: number | null;
  parent_id: string | null;
  parent_ids: string;
  chain_depth: number;
  chain_path: string | null;
}

export interface CreateProvenanceParams {
  type: ProvenanceType;
  source_type: SourceType;
  source_id?: string | null;
  source_path?: string | null;
  root_document_id?: string | null;
  content_hash: string;
  input_hash?: string | null;
  file_hash?: string | null;
  processor: string;
  processor_version: string;
  processing_params: Record<string, unknown>;
  processing_duration_ms?: number | null;
  processing_quality_score?: number | null;
  location?: ProvenanceLocation | null;
  source_file_created_at?: string | null;
  source_file_modified_at?: string | null;
}

export interface VerificationFailedItem {
  id: string;
  expected_hash: string;
  computed_hash: string;
  [key: string]: unknown;
}

export interface VerificationResult {
  verified?: boolean;
  valid?: boolean;
  verified_at: string;
  duration_ms?: number;
  error_count?: number;
  errors?: string[];
  chain_intact?: boolean;
  hashes_verified?: number;
  hashes_failed?: number;
  failed_items?: VerificationFailedItem[];
}

export interface W3CProvDocument {
  prefix: Record<string, string>;
  entity: Record<string, Record<string, unknown>>;
  activity: Record<string, Record<string, unknown>>;
  agent: Record<string, Record<string, unknown>>;
  wasGeneratedBy: Record<string, Record<string, unknown>>;
  wasDerivedFrom: Record<string, Record<string, unknown>>;
  wasAttributedTo: Record<string, Record<string, unknown>>;
  used: Record<string, Record<string, unknown>>;
}
