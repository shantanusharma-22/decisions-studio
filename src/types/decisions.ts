export type SampleModality = "text" | "image" | "pdf" | "audio" | "video";

export interface DecisionCriterion {
  id: string;
  question: string;
  options: string[];
  threshold: number;
}

export interface EvaluationSample {
  id: string;
  label: string;
  modality: SampleModality;
  mimeType: string;
  contentPreview: string;
}

export interface DecisionScore {
  sampleId: string;
  criterionId: string;
  probabilities: Record<string, number>;
  latencyMs: number;
}
