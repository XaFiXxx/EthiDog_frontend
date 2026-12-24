export type Option = {
  label: string;
  value: string;
};

export type Question = {
  id: string;
  title: string;
  description?: string;
  options: Option[];
};

export type Etape = {
  title: string;
  subtitle: string;
  icon: string;
  questions: Question[];
};
