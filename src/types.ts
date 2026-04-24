export interface Author {
  name: string;
}

export interface Message {
  id: string;
  from: Author;
  type: 'response' | 'message' | 'typing';
  time: string;
  text?: string;
}