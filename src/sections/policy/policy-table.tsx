'use client';

import { StatusBadge } from '@/components/commons/status-badge';
import { formatDate } from '@/utils/date-formatter';
import { type Policy } from '@/types/policy';

type Props = {
  policies: Policy[];
  totalCount: number;
  isAdmin: boolean;
  onEdit: (policy: Policy) => void;
  onDelete: (policy: Policy) => void;
};

const COLUMNS_BASE = ['Code', 'Title', 'Status', 'Created Date', 'Updated Date'];

export function PolicyTable({ policies, totalCount, isAdmin, onEdit, onDelete }: Props) {
  const columns = isAdmin ? [...COLUMNS_BASE, 'Actions'] : COLUMNS_BASE;

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-gray-200">
              {columns.map((col) => (
                <th
                  key={col}
                  className={`px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-[0.04em] whitespace-nowrap ${col === 'Actions' ? 'text-right' : 'text-left'}`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {policies.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-12 px-4 text-center text-sm text-gray-400"
                >
                  No policies found.
                </td>
              </tr>
            ) : (
              policies.map((policy, idx) => (
                <tr
                  key={policy.id}
                  className={`hover:bg-gray-50 transition-colors duration-100 ${idx < policies.length - 1 ? 'border-b border-slate-100' : ''}`}
                >
                  {/* Code */}
                  <td className="px-4 py-3 align-middle text-sm leading-[22px]">
                    <span className="font-mono text-[13px] font-semibold text-gray-700 bg-slate-100 border border-gray-200 px-2 py-0.5 rounded">
                      {policy.code}
                    </span>
                  </td>

                  {/* Title */}
                  <td className="px-4 py-3 align-middle text-sm leading-[22px] max-w-[280px]">
                    <span className="block font-medium text-gray-900 truncate" title={policy.title}>
                      {policy.title}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3 align-middle text-sm leading-[22px]">
                    <StatusBadge active={policy.isActive} />
                  </td>

                  {/* Created Date */}
                  <td className="px-4 py-3 align-middle text-sm leading-[22px] text-gray-500 whitespace-nowrap">
                    {formatDate(policy.createdAt)}
                  </td>

                  {/* Updated Date */}
                  <td className="px-4 py-3 align-middle text-sm leading-[22px] text-gray-500 whitespace-nowrap">
                    {formatDate(policy.updatedAt)}
                  </td>

                  {/* Actions — ADMIN only */}
                  {isAdmin && (
                    <td className="px-4 py-3 align-middle text-sm leading-[22px] text-right whitespace-nowrap">
                      <button
                        id={`edit-${policy.id}`}
                        onClick={() => onEdit(policy)}
                        className="px-2 py-1 text-[13px] font-medium text-primary-500 rounded bg-transparent border-none cursor-pointer hover:bg-primary-50 transition-colors duration-100"
                      >
                        Edit
                      </button>
                      <button
                        id={`delete-${policy.id}`}
                        onClick={() => onDelete(policy)}
                        className="ml-1 px-2 py-1 text-[13px] font-medium text-red-600 rounded bg-transparent border-none cursor-pointer hover:bg-red-50 transition-colors duration-100"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer count */}
      <div className="px-4 py-2.5 border-t border-slate-100 flex items-center">
        <p className="m-0 text-[13px] text-gray-400 leading-5">
          Showing <strong className="text-gray-500">{policies.length}</strong> of{' '}
          <strong className="text-gray-500">{totalCount}</strong> policies
        </p>
      </div>
    </div>
  );
}
