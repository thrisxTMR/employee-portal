'use client';

import { Modal } from '@/components/ui/modal';
import { type Policy } from '@/types/policy';

type Props = {
  policy: Policy;
  onConfirm: () => void;
  onClose: () => void;
};

export function PolicyDeleteModal({ policy, onConfirm, onClose }: Props) {
  const footer = (
    <>
      <button
        onClick={onClose}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 transition-colors duration-150"
      >
        Cancel
      </button>
      <button
        onClick={onConfirm}
        className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-red-600 rounded-md cursor-pointer hover:bg-red-700 transition-colors duration-150"
      >
        Delete
      </button>
    </>
  );

  return (
    <Modal title="Delete Policy" onClose={onClose} footer={footer} maxWidth="max-w-[420px]">
      <p className="text-sm text-gray-600 leading-[22px] m-0">
        Are you sure you want to delete{' '}
        <strong className="text-gray-900">
          {policy.code} – {policy.title}
        </strong>
        ? This action cannot be undone.
      </p>
    </Modal>
  );
}
