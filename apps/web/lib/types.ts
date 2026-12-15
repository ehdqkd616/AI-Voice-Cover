// Mirrors services/api/app/schemas/*.py. Hand-kept in sync for the MVP —
// a real OpenAPI->TS codegen step is a natural follow-up once the API is
// stable enough to be worth generating from.

export type UserStatus = "pending" | "approved" | "rejected" | "suspended";

export interface User {
  id: string;
  username: string;
  name: string;
  status: UserStatus;
  is_approved: boolean;
  is_admin: boolean;
  created_at: string;
  /** 비밀번호를 서버 .env(ADMIN_PASSWORD)로 관리하는 공통 관리자 계정 */
  password_managed: boolean;
}

export interface AdminUser extends User {
  signup_note: string | null;
  reject_reason: string | null;
  approved_at: string | null;
  last_login_at: string | null;
}

export interface AdminStats {
  users: { total: number; pending: number; by_status: Record<string, number> };
  today: { signups: number; logins: number; login_failures: number };
  week_signups: number;
}

export interface AuditLogItem {
  id: number;
  action: string;
  target_id: string | null;
  detail: Record<string, unknown> | null;
  ip: string | null;
  created_at: string;
  actor_username: string | null;
}

export interface SignupInput {
  username: string;
  name: string;
  password: string;
  signup_note?: string;
  agree_terms: boolean;
  agree_privacy: boolean;
}

export interface MeResponse {
  user: User | null;
}

export interface ApiErrorBody {
  error: { code: string; message: string; detail: Record<string, unknown>; retryable: boolean };
}

export interface UploadResponse {
  media_id: string;
  title: string | null;
  duration_sec: number | null;
  content_hash: string;
}

export interface MediaUrlResponse {
  media_id: string;
  url: string;
  expires_in_sec: number;
}

export interface YoutubeInfoResponse {
  video_id: string;
  title: string;
  channel: string;
  duration_sec: number;
  thumbnail: string | null;
  cached: boolean;
}

export interface JobCreatedResponse {
  job_id: string;
  status: string;
  queue_position?: number | null;
  eta_sec?: number | null;
  cached: boolean;
}

export interface JobStatusResponse {
  job_id: string;
  type: string;
  stage: "ingest" | "separate" | "convert" | "mix";
  status: "queued" | "running" | "succeeded" | "failed";
  progress: number;
  output_media: string[] | null;
  error_code: string | null;
  error_message: string | null;
  cache_hit: boolean;
  queued_at: string;
  started_at: string | null;
  finished_at: string | null;
}

export interface VoiceModel {
  id: string;
  name: string;
  description: string | null;
  thumbnail_url: string | null;
  version: string;
  sample_rate: number;
  has_f0: boolean;
  pairing_confidence: string;
  /** 관리자 계정에만 보이는 모델 (회원 목록에는 아예 없다) */
  admin_only?: boolean;
}

export interface VoiceModelAdmin extends VoiceModel {
  weight_filename: string;
  index_filename: string | null;
  is_active: boolean;
  admin_only: boolean;
}

export type F0Method = "pm" | "rmvpe" | "fcpe";
export type OutputFormat = "mp3-320" | "wav";
export type SeparationQuality = "fast" | "high";
export type SeparationEngine = "demucs" | "mdx_net";

export interface CoverRequest {
  media_id?: string;
  youtube_url?: string;
  voice_model_id: string;
  f0_up_key: number;
  f0_method: F0Method;
  index_rate: number;
  protect: number;
  rms_mix_rate: number;
  output_format: OutputFormat;
  vocal_gain_db: number;
  quality: SeparationQuality;
  separation_engine: SeparationEngine;
  instrumental_pitch: number;
}

export interface LibraryItem {
  job_id: string;
  media_id: string;
  title: string | null;
  artist: string | null;
  voice_model_name: string | null;
  source_type: string | null;
  duration_sec: number | null;
  output_format: string | null;
  created_at: string;
}

export type TrainingStage = "prepare" | "preprocess" | "extract" | "train" | "index";

export interface TrainingRequest {
  name: string;
  description?: string;
  media_ids: string[];
  auto_vocal: boolean;
  epochs: number;
  batch_size: number;
  sample_rate: "40k" | "48k";
}

export interface TrainingJob {
  job_id: string;
  name: string;
  description: string | null;
  status: "queued" | "running" | "succeeded" | "failed";
  stage: TrainingStage;
  progress: number;
  epochs: number;
  current_epoch: number;
  eta_sec: number | null;
  sample_rate: string;
  batch_size: number;
  effective_batch_size: number | null;
  auto_vocal: boolean;
  file_count: number;
  dataset_seconds: number | null;
  voice_model_id: string | null;
  error_code: string | null;
  error_message: string | null;
  queued_at: string;
  started_at: string | null;
  finished_at: string | null;
  checkpoint_epoch: number | null;
  has_checkpoint: boolean;
  has_model_file: boolean;
  resume_count: number;
}

export interface TrainingLog {
  stage: TrainingStage;
  lines: string[];
}
