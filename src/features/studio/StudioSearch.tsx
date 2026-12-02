import { assignAnimation } from '../../application/assignAnimation';
import { useEffect, useRef, useState } from 'react';
import { Search, ArrowUpRight, Layers, Film, PenTool } from 'lucide-react';
import { useEditorStore } from '../../application/editorStore';
import {
  useDesignDraftStore,
  type DesignToolId,
} from '../../application/designDraftStore';
import { useProjectStore } from '../../application/projectStore';
import { addObjectAction } from '../../application/addObjectAction';
import { actionPresets, availablePresets } from '../scene/panels/ActionShelf';
import { ModalDialog } from '../../components/ui/ModalDialog';

const drawingTools: [DesignToolId, string, string][] = [
  ['select', 'Select', 'V'],
  ['node', 'Edit path points', 'A'],
  ['pen', 'Pen', 'P'],
  ['shape', 'Shape', 'U'],
  ['text', 'Text', 'T'],
  ['brush', 'Brush', 'B'],
  ['eyedropper', 'Eyedropper', 'I'],
  ['eraser', 'Eraser', 'E'],
];
const sceneTools = [
  ['select', 'Select', 'V'],
  ['shape', 'Shape', 'U'],
  ['text', 'Text', 'T'],
  ['hand', 'Hand', 'H'],
] as const;
interface Result {
  label: string;
  section: string;
  icon: typeof Search;
  keyHint?: string;
  run: () => void;
}

export function StudioSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const editor = useEditorStore();
  const doc = useProjectStore((s) => s.document);
  const drawing = useDesignDraftStore((s) => s.active);
  useEffect(() => {
    function keydown(e: KeyboardEvent) {
      if (
        e.key.toLowerCase() === 'k' &&
        (e.metaKey || e.ctrlKey) &&
        !document.querySelector('[aria-modal=true]')
      ) {
        e.preventDefault();
        setQuery('');
        setActive(0);
        setOpen(true);
      }
    }
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, []);
  useEffect(() => {
    if (open)
      list.current
        ?.querySelector('[aria-selected=true]')
        ?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);
  const results: Result[] = [];
  if (open && doc) {
    if (editor.mode === 'design' && drawing) {
      for (const [id, label, keyHint] of drawingTools)
        results.push({
          label,
          section: 'Design tool',
          icon: PenTool,
          keyHint,
          run: () => useDesignDraftStore.getState().setActiveTool(id),
        });
    }
    if (editor.mode === 'scene') {
      const obj =
        editor.selectedObjectIds[0] && doc.objects[editor.selectedObjectIds[0]];
      if (obj)
        for (const category of ['motion', 'appearance'] as const)
          for (const id of availablePresets(category, obj)) {
            const [icon, label] = actionPresets[id];
            results.push({
              label: 'Add ' + label,
              section: category === 'motion' ? 'Motion' : 'Appearance',
              icon,
              run: () => {
                addObjectAction(doc, obj, category, id);
              },
            });
          }
      if(obj?.kind==='character') {
        const asset=doc.assets[obj.assetId];
        if(asset?.kind==='character')for(const id of asset.animationIds){const anim=doc.animations[id];
          if(anim)results.push({label:'Play '+anim.name,section:'Animation',icon:Film,run:()=>assignAnimation(obj,anim)});
        }
      }
      for (const [id, label, keyHint] of sceneTools)
        results.push({
          label,
          section: 'Canvas tool',
          icon: PenTool,
          keyHint,
          run: () => editor.setActiveTool(id),
        });
      for (const object of Object.values(doc.objects))
        if (object?.sceneId === editor.activeSceneId)
          results.push({
            label: object.name,
            section: 'Layer',
            icon: Layers,
            run: () => editor.selectObjects([object.id]),
          });
      for (const sceneId of doc.sceneOrder) {
        const scene = doc.scenes[sceneId];
        if (scene)
          results.push({
            label: scene.name,
            section: 'Scene',
            icon: Film,
            run: () => editor.setActiveScene(sceneId),
          });
      }
    }
  }
  const words = query.trim().toLocaleLowerCase().split(/\s+/);
  const matches = results.filter((r) =>
    words.every((w) =>
      (r.section + ' ' + r.label).toLocaleLowerCase().includes(w),
    ),
  );
  function choose(index: number) {
    const item = matches[index];
    if (item) {
      setOpen(false);
      item.run();
    }
  }
  return (
    <>
      <button
        type="button"
        className="cs-tool-btn"
        title="Find tools and actions (Ctrl/Cmd K)"
        aria-label="Find tools and actions"
        disabled={editor.mode === 'design' && !drawing}
        onClick={() => {
          setQuery('');
          setActive(0);
          setOpen(true);
        }}
      >
        <Search size={16} />
      </button>
      <ModalDialog
        title="Find tools and actions"
        open={open}
        onClose={() => setOpen(false)}
        size="sm"
      >
        <div className="cs-studio-search">
          <label className="cs-studio-search__input">
            <Search size={16} />
            <input
              data-initial-focus="true"
              role="combobox"
              aria-expanded="true"
              aria-controls="studio-search-results"
              aria-autocomplete="list"
              aria-activedescendant={
                matches[active] ? 'studio-result-' + active : undefined
              }
              aria-label="Search studio commands"
              placeholder={
                editor.mode === 'scene'
                  ? 'Find a tool, action, layer or scene…'
                  : 'Find an artwork tool…'
              }
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === 'Enter') {
                  e.preventDefault();
                  choose(active);
                }
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActive((n) =>
                    Math.max(
                      0,
                      Math.min(
                        matches.length - 1,
                        n + (e.key === 'ArrowDown' ? 1 : -1),
                      ),
                    ),
                  );
                }
              }}
            />
          </label>
          <div
            className="cs-studio-search__results"
            role="listbox"
            aria-label="Results"
            id="studio-search-results"
            ref={list}
          >
            {matches.map(({ label, section, icon: Icon, keyHint }, i) => (
              <button
                type="button"
                role="option"
                id={'studio-result-' + i}
                key={section + i}
                tabIndex={-1}
                aria-selected={active === i}
                onClick={() => choose(i)}
              >
                <Icon size={15} />
                <span>{label}</span>
                <small>{section}</small>
                {keyHint ? <kbd>{keyHint}</kbd> : <ArrowUpRight size={12} />}
              </button>
            ))}
          </div>
          {!matches.length && <p role="status">No matching commands.</p>}
        </div>
      </ModalDialog>
    </>
  );
}
