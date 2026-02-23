export interface ClusterResultItem {
  cluster_index: number;
  document_count: number;
  coherence_score: number;
  centroid: number[];
  document_ids: string[];
  similarities: number[];
  probabilities: number[];
}

export interface ClusterRunResult {
  run_id: string;
  algorithm: string;
  n_clusters: number;
  total_documents: number;
  noise_document_ids: string[];
  silhouette_score: number;
  clusters: ClusterResultItem[];
  processing_duration_ms: number;
}

export interface Cluster {
  id: string;
  run_id: string;
  cluster_index: number;
  label: string | null;
  description: string | null;
  classification_tag: string | null;
  document_count: number;
  centroid_json: string | null;
  top_terms_json: string | null;
  coherence_score: number | null;
  algorithm: string;
  algorithm_params_json: string | null;
  silhouette_score: number | null;
  content_hash: string;
  provenance_id: string;
  created_at: string;
  processing_duration_ms: number | null;
}

export interface DocumentCluster {
  id: string;
  document_id: string;
  cluster_id: string | null;
  run_id: string;
  similarity_to_centroid: number;
  membership_probability: number;
  is_noise: boolean;
  assigned_at: string;
}

export interface ClusterRunConfig {
  algorithm: 'hdbscan' | 'kmeans' | 'agglomerative';
  n_clusters: number | null;
  min_cluster_size: number;
  distance_threshold: number | null;
  linkage: string;
}
