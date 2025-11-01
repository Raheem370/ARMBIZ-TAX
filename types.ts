
export interface Service {
  name: string;
  description: string;
  price: string;
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
