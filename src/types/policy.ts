export type Policy = {
  id: string;
  code: string;
  title: string;
  content: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type FilterType = 'all' | 'active' | 'inactive';

export type ModalMode = 'create' | 'edit';

export type PolicyFormState = {
  code: string;
  title: string;
  content: string;
  isActive: boolean;
};

export type PolicyFormErrors = Partial<Record<keyof PolicyFormState, string>>;

export const EMPTY_FORM: PolicyFormState = {
  code: '',
  title: '',
  content: '',
  isActive: true,
};
