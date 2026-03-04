'use client';

import { Modal } from '@/components/ui/modal';
import { FormField, FormInput, FormTextarea } from '@/components/form/form-field';
import { Toggle } from '@/components/buttons/toggle';
import { type ModalMode, type PolicyFormState, type PolicyFormErrors } from '@/types/policy';

type Props = {
  mode: ModalMode;
  form: PolicyFormState;
  errors: PolicyFormErrors;
  onChange: (field: keyof PolicyFormState, value: string | boolean) => void;
  onSave: () => void;
  onClose: () => void;
};

export function PolicyFormModal({ mode, form, errors, onChange, onSave, onClose }: Props) {
  const title = mode === 'create' ? 'Create Policy' : 'Edit Policy';
  const saveLabel = mode === 'create' ? 'Create Policy' : 'Save Changes';

  const footer = (
    <>
      <button
        onClick={onClose}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 transition-colors duration-150"
      >
        Cancel
      </button>
      <button
        onClick={onSave}
        className="px-4 py-2 text-sm font-medium text-white bg-primary-500 border border-primary-500 rounded-md cursor-pointer hover:bg-primary-600 transition-colors duration-150"
      >
        {saveLabel}
      </button>
    </>
  );

  return (
    <Modal title={title} onClose={onClose} footer={footer}>
      <div className="flex flex-col gap-4.5">
        <FormField label="Code" error={errors.code} required>
          <FormInput
            id="policy-code"
            value={form.code}
            onChange={(e) => onChange('code', e.target.value)}
            placeholder="e.g. POL-008"
            hasError={!!errors.code}
          />
        </FormField>

        <FormField label="Title" error={errors.title} required>
          <FormInput
            id="policy-title"
            value={form.title}
            onChange={(e) => onChange('title', e.target.value)}
            placeholder="Policy name"
            hasError={!!errors.title}
          />
        </FormField>

        <FormField label="Content" error={errors.content} required>
          <FormTextarea
            id="policy-content"
            value={form.content}
            onChange={(e) => onChange('content', e.target.value)}
            placeholder="Describe the policy..."
            rows={5}
            hasError={!!errors.content}
          />
        </FormField>

        <div className="flex items-center justify-between px-3.5 py-3 bg-slate-50 border border-gray-200 rounded-md">
          <div>
            <p className="m-0 text-sm font-medium text-gray-900">Active</p>
            <p className="m-0 mt-0.5 text-xs text-gray-500 leading-4">
              Inactive policies are hidden from employees
            </p>
          </div>
          <Toggle checked={form.isActive} onChange={(v) => onChange('isActive', v)} />
        </div>
      </div>
    </Modal>
  );
}
