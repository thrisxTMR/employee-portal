'use client';

import { useState, useMemo } from 'react';

import { mockPolicies } from '@/mock/policies';
import { generateId } from '@/utils/id-generator';

import { PolicyTable } from '@/sections/policy/policy-table';
import { PolicyToolbar } from '@/sections/policy/policy-toolbar';
import { PolicyFormModal } from '@/sections/policy/policy-form-modal';
import { PolicyDeleteModal } from '@/sections/policy/policy-delete-modal';

import {
  type Policy,
  type FilterType,
  type ModalMode,
  type PolicyFormState,
  type PolicyFormErrors,
  EMPTY_FORM,
} from '@/types/policy';

const currentUserRole: 'ADMIN' | 'EMPLOYEE' = 'ADMIN';
const isAdmin = currentUserRole === 'ADMIN';

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>(mockPolicies);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('create');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PolicyFormState>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<PolicyFormErrors>({});
  const [deletingPolicy, setDeletingPolicy] = useState<Policy | null>(null);

  const filtered = useMemo(
    () =>
      policies.filter((p) => {
        const q = search.toLowerCase();
        const matchesSearch = p.code.toLowerCase().includes(q) || p.title.toLowerCase().includes(q);
        const matchesFilter = filter === 'all' || (filter === 'active' ? p.isActive : !p.isActive);
        return matchesSearch && matchesFilter;
      }),
    [policies, search, filter]
  );

  function handleFormChange(field: keyof PolicyFormState, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) setFormErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validateForm(): boolean {
    const errs: PolicyFormErrors = {};
    if (!form.code.trim()) errs.code = 'Code is required.';
    if (!form.title.trim()) errs.title = 'Title is required.';
    if (!form.content.trim()) errs.content = 'Content is required.';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function openCreate() {
    setForm(EMPTY_FORM);
    setFormErrors({});
    setModalMode('create');
    setEditingId(null);
    setIsFormOpen(true);
  }

  function openEdit(policy: Policy) {
    setForm({
      code: policy.code,
      title: policy.title,
      content: policy.content,
      isActive: policy.isActive,
    });
    setFormErrors({});
    setModalMode('edit');
    setEditingId(policy.id);
    setIsFormOpen(true);
  }

  function handleSave() {
    if (!validateForm()) return;
    const now = new Date().toISOString();

    if (modalMode === 'create') {
      const next: Policy = {
        id: generateId(),
        code: form.code.trim(),
        title: form.title.trim(),
        content: form.content.trim(),
        isActive: form.isActive,
        createdAt: now,
        updatedAt: now,
      };
      setPolicies((prev) => [next, ...prev]);
    } else if (editingId) {
      setPolicies((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                ...form,
                code: form.code.trim(),
                title: form.title.trim(),
                content: form.content.trim(),
                updatedAt: now,
              }
            : p
        )
      );
    }
    setIsFormOpen(false);
  }

  function handleDelete() {
    if (!deletingPolicy) return;
    setPolicies((prev) => prev.filter((p) => p.id !== deletingPolicy.id));
    setDeletingPolicy(null);
  }

  return (
    <div>
      {isFormOpen && (
        <PolicyFormModal
          mode={modalMode}
          form={form}
          errors={formErrors}
          onChange={handleFormChange}
          onSave={handleSave}
          onClose={() => setIsFormOpen(false)}
        />
      )}
      {deletingPolicy && (
        <PolicyDeleteModal
          policy={deletingPolicy}
          onConfirm={handleDelete}
          onClose={() => setDeletingPolicy(null)}
        />
      )}

      <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
        <div>
          <h1 className="m-0 mb-1 text-[22px] font-bold text-gray-900 leading-[30px]">Policies</h1>
          <p className="m-0 text-sm text-gray-500 leading-[22px]">
            Manage internal company policies
          </p>
        </div>
        {isAdmin && (
          <button
            id="create-policy-btn"
            onClick={openCreate}
            className="px-4 py-2 text-sm font-medium text-white bg-primary-500 border border-primary-500 rounded-md cursor-pointer hover:bg-primary-600 transition-colors duration-150"
          >
            Create Policy
          </button>
        )}
      </div>

      <PolicyToolbar
        search={search}
        filter={filter}
        onSearchChange={setSearch}
        onFilterChange={setFilter}
      />

      <PolicyTable
        policies={filtered}
        totalCount={policies.length}
        isAdmin={isAdmin}
        onEdit={openEdit}
        onDelete={setDeletingPolicy}
      />
    </div>
  );
}
