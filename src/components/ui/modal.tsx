import { type ReactNode } from 'react';

type ModalProps = {
  title: string;
  onClose: () => void;
  footer: ReactNode;
  children: ReactNode;
  maxWidth?: string;
};

export function Modal({
  title,
  onClose,
  footer,
  children,
  maxWidth = 'max-w-[520px]',
}: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-slate-900/45"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`bg-white rounded-lg w-full ${maxWidth} mx-4 shadow-xl`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
          <h2 className="text-md font-semibold text-gray-900 m-0">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-gray-400 hover:text-gray-600 text-xl leading-none p-1 rounded cursor-pointer border-none bg-transparent transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-6">{children}</div>

        <div className="flex justify-end gap-2.5 px-6 py-4 border-t border-gray-200">{footer}</div>
      </div>
    </div>
  );
}
