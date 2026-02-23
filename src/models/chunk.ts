export interface ChunkResult {
  index: number;
  text: string;
  startOffset: number;
  endOffset: number;
  overlapWithPrevious: number;
  overlapWithNext: number;
  pageNumber: number | null;
  pageRange: string | null;
  headingContext: string | null;
  headingLevel: number | null;
  sectionPath: string | null;
  contentTypes: string[];
  isAtomic: boolean;
  tableMetadata: {
    columnHeaders: string[];
    rowCount: number;
    columnCount: number;
    summary: string;
    caption?: string;
    continuationOf?: number | string;
  } | null;
}

export interface ChunkingConfig {
  chunkSize: number;
  overlapPercent: number;
  maxChunkSize: number;
  minChunkSize?: number;
  headingNormalization?: { enabled: boolean; minPatternCount?: number };
}

export const DEFAULT_CHUNKING_CONFIG: ChunkingConfig = {
  chunkSize: 2000,
  overlapPercent: 10,
  maxChunkSize: 8000,
};

export function getOverlapCharacters(config: ChunkingConfig): number {
  return Math.floor(config.chunkSize * (config.overlapPercent / 100));
}

export interface Chunk {
  id: string;
  document_id: string;
  ocr_result_id: string;
  text: string;
  text_hash: string;
  chunk_index: number;
  character_start: number;
  character_end: number;
  page_number: number | null;
  page_range: string | null;
  overlap_previous: number;
  overlap_next: number;
  provenance_id: string;
  created_at: string;
  embedding_status: 'pending' | 'complete' | 'failed';
  embedded_at: string | null;
  ocr_quality_score: number | null;
  heading_context: string | null;
  heading_level: number | null;
  section_path: string | null;
  content_types: string | null;
  is_atomic: number;
  chunking_strategy: string;
}
