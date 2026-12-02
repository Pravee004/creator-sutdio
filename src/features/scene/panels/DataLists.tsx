import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useProjectStore } from '../../../application/projectStore';
import { createId } from '../../../domain/ids';
import type { ListDefinition } from '../../../domain/models';
import { PropertySection } from '../../../components/ui/PropertySection';

function ListItems({ list }: { list: ListDefinition }) {
  const dispatch = useProjectStore((s) => s.dispatch);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const replace = (next: ListDefinition) =>
    dispatch({ type: 'replaceList', listId: list.id, next });
  function append() {
    const raw = input.trim();
    if (list.itemType !== 'boolean' && !raw) return;
    const value =
      list.itemType === 'number'
        ? Number(raw)
        : list.itemType === 'boolean'
          ? raw === 'true'
          : raw;
    if (typeof value === 'number' && !Number.isFinite(value)) {
      setError('Enter a finite number.');
      return;
    }
    if (!list.allowDuplicates && list.initial.some((item) => item === value)) {
      setError('This value is already in the list.');
      return;
    }
    if (list.itemType === 'number' && typeof value === 'number')
      replace({ ...list, initial: [...list.initial, value] });
    if (list.itemType === 'boolean' && typeof value === 'boolean')
      replace({ ...list, initial: [...list.initial, value] });
    if (list.itemType === 'text' && typeof value === 'string')
      replace({ ...list, initial: [...list.initial, value] });
    setError('');
    setInput('');
  }
  function remove(index: number) {
    if (list.itemType === 'number')
      replace({ ...list, initial: list.initial.filter((_, i) => i !== index) });
    if (list.itemType === 'boolean')
      replace({ ...list, initial: list.initial.filter((_, i) => i !== index) });
    if (list.itemType === 'text')
      replace({ ...list, initial: list.initial.filter((_, i) => i !== index) });
  }
  return (
    <details className="cs-data-list">
      <summary>
        {list.name}{' '}
        <small>
          {list.itemType} · {list.initial.length}
        </small>
      </summary>
      <div className="cs-data-list__values">
        {list.initial.map((value, i) => (
          <button
            key={i}
            type="button"
            className="cs-btn cs-btn--sm"
            aria-label={'Remove ' + value + ' at position ' + (i + 1)}
            onClick={() => remove(i)}
          >
            {String(value)} <X size={12} />
          </button>
        ))}
      </div>
      <form
        className="cs-prop-row"
        onSubmit={(e) => {
          e.preventDefault();
          append();
        }}
      >
        {list.itemType === 'boolean' ? (
          <select
            aria-label={'New item for ' + list.name}
            value={input || 'false'}
            onChange={(e) => setInput(e.target.value)}
          >
            <option>false</option>
            <option>true</option>
          </select>
        ) : (
          <input
            aria-label={'New item for ' + list.name}
            className="cs-panel-content__search-input"
            placeholder="Add value…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        )}
        <button
          type="submit"
          className="cs-tool-btn"
          aria-label={'Append to ' + list.name}
        >
          <Plus size={14} />
        </button>
      </form>
      {error && <small role="alert">{error}</small>}
    </details>
  );
}

export function DataLists() {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const [name, setName] = useState('');
  const [type, setType] = useState<ListDefinition['itemType']>('text');
  if (!doc) return null;
  const lists = Object.values(doc.lists).filter(
    (list): list is ListDefinition => Boolean(list),
  );
  return (
    <PropertySection title="Lists" badge={lists.length} defaultOpen={false}>
      <form
        className="cs-prop-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          dispatch({
            type: 'addList',
            list: {
              id: createId('list'),
              name: name.trim(),
              itemType: type,
              initial: [],
              allowDuplicates: true,
              scope: { kind: 'project' },
              reset: 'session',
            },
          });
          setName('');
        }}
      >
        <input
          aria-label="New list name"
          placeholder="List name…"
          className="cs-panel-content__search-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          aria-label="List item type"
          className="cs-canvas-toolbar__select"
          value={type}
          onChange={(e) => setType(e.target.value as typeof type)}
        >
          <option value="text">Text</option>
          <option value="number">Number</option>
          <option value="boolean">Boolean</option>
        </select>
        <button
          type="submit"
          className="cs-tool-btn"
          aria-label="Create list"
          disabled={!name.trim()}
        >
          <Plus size={14} />
        </button>
      </form>
      {lists.map((list) => (
        <ListItems key={list.id} list={list} />
      ))}
    </PropertySection>
  );
}
