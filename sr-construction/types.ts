export interface Project {
  id: number;
  title: string;
  category: string;
  location?: string;
  image: string;
  size: 'small' | 'medium' | 'large';
  concept?: string;
  materials?: string[];
  outcome?: string;
  gallery?: string[];
}

export interface ConsultationResponse {
  palette: string[];
  style: string;
  suggestion: string;
}
