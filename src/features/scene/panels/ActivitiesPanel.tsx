import React, { useState } from 'react';
import {
  CheckSquare,
  GitBranch,
  Hash,
  Link2,
  ListOrdered,
  Mic,
  MousePointerClick,
  Move,
  PaintBucket,
  PenTool,
  Puzzle,
  TextCursorInput,
} from 'lucide-react';
import { createId } from '../../../domain/ids';
import type { Activity, ActivityKind } from '../../../domain/models';
import { useProjectStore } from '../../../application/projectStore';
import { useEditorStore } from '../../../application/editorStore';
import './Panels.scss';

const ACTIVITY_CATALOG: {
  kind: ActivityKind;
  name: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  { kind: 'tapClick', name: 'Tap / Click', desc: 'Select, explore, reveal or sequence', icon: <MousePointerClick size={16} /> },
  { kind: 'multipleChoice', name: 'Multiple Choice', desc: 'Single, multiple or poll options', icon: <CheckSquare size={16} /> },
  { kind: 'dragDrop', name: 'Drag & Drop', desc: 'Place items into target zones', icon: <Move size={16} /> },
  { kind: 'matchPairs', name: 'Match the Pairs', desc: 'Connect source & target items', icon: <Link2 size={16} /> },
  { kind: 'arrangeOrder', name: 'Arrange in Order', desc: 'Sort items into sequence', icon: <ListOrdered size={16} /> },
  { kind: 'fillBlanks', name: 'Fill in the Blanks', desc: 'Typing, numbers, Tamil & word bank', icon: <TextCursorInput size={16} /> },
  { kind: 'counting', name: 'Counting', desc: 'Tap to count & target quantities', icon: <Hash size={16} /> },
  { kind: 'drawingTracing', name: 'Drawing / Tracing', desc: 'Free draw or guided tracing', icon: <PenTool size={16} /> },
  { kind: 'coloring', name: 'Coloring', desc: 'Region fill with palette', icon: <PaintBucket size={16} /> },
  { kind: 'voiceAnswer', name: 'Voice Answer', desc: 'Speech capture with text fallback', icon: <Mic size={16} /> },
  { kind: 'puzzle', name: 'Puzzle', desc: 'Position & rotation piece assembly', icon: <Puzzle size={16} /> },
  { kind: 'interactiveStory', name: 'Interactive Story', desc: 'Conditional choices & branching', icon: <GitBranch size={16} /> },
];

export const ActivitiesPanel: React.FC = () => {
  const doc = useProjectStore((s) => s.document);
  const dispatch = useProjectStore((s) => s.dispatch);
  const activeSceneId = useEditorStore((s) => s.activeSceneId);
  const playheadMs = useEditorStore((s) => s.playheadMs);
  const selectActivity = useEditorStore((s) => s.selectActivity);

  const [query, setQuery] = useState('');

  if (!doc || !activeSceneId) return null;

  const filtered = ACTIVITY_CATALOG.filter(
    (item) =>
      !query ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.desc.toLowerCase().includes(query.toLowerCase())
  );

  const handleAddActivity = (kind: ActivityKind, title: string) => {
    const id = createId<'activity'>('act');
    const base = {
      id,
      sceneId: activeSceneId,
      name: title,
      enabled: true,
      questionObjectIds: [],
      activation: 'blocking' as const,
      submission: { mode: 'instant' as const },
      retries: { allowed: true, maximumAttempts: 3, resetSelection: true },
      completion: { kind: 'correct' as const },
      feedbackBarrier: 'afterBlockingActions' as const,
    };

    let activity: Activity;
    switch (kind) {
      case 'tapClick':
        activity = {
          ...base,
          kind: 'tapClick',
          config: {
            objectIds: [],
            selection: { mode: 'single', allowDeselect: false, highlight: { enabled: true, color: '#8B7CF6', style: 'outline' } },
            validation: { kind: 'correctObjects', correctObjectIds: [], match: 'any' },
            purpose: 'select',
          },
        };
        break;
      case 'multipleChoice':
        activity = {
          ...base,
          kind: 'multipleChoice',
          config: {
            options: [],
            grading: { kind: 'graded', correctOptionIds: [] },
            selection: { mode: 'single', allowDeselect: false, highlight: { enabled: true, color: '#8B7CF6', style: 'outline' } },
            shuffle: false,
          },
        };
        break;
      case 'dragDrop':
        activity = {
          ...base,
          kind: 'dragDrop',
          config: {
            draggableIds: [],
            targets: [],
            snap: 'center',
            returnOnWrong: true,
            lockOnCorrect: true,
            requiredPlacements: 1,
            grading: 'mapped',
          },
        };
        break;
      case 'matchPairs':
        activity = {
          ...base,
          kind: 'matchPairs',
          config: {
            sourceIds: [],
            targetIds: [],
            correctPairs: [],
            allowMultiplePerSource: false,
            allowMultiplePerTarget: false,
            allowRemove: true,
            lockCorrect: true,
            shuffle: false,
            line: { color: '#8B7CF6', width: 3, style: 'curved' },
            requiredPairs: 1,
          },
        };
        break;
      case 'arrangeOrder':
        activity = {
          ...base,
          kind: 'arrangeOrder',
          config: {
            itemIds: [],
            correctOrder: [],
            orientation: 'horizontal',
            shuffle: true,
            snap: true,
            partialCorrectness: true,
          },
        };
        break;
      case 'fillBlanks':
        activity = {
          ...base,
          kind: 'fillBlanks',
          submission: { mode: 'manual' },
          config: {
            blanks: [],
            method: 'typing',
            wordBank: [],
            caseSensitive: false,
            ignoreWhitespace: true,
            normalizeUnicode: true,
            language: doc.settings.language,
            graded: true,
          },
        };
        break;
      case 'counting':
        activity = {
          ...base,
          kind: 'counting',
          config: {
            countableIds: [],
            method: 'tapUnique',
            targetCount: 3,
            step: 1,
            min: 0,
            preventDuplicates: true,
            decrementAllowed: false,
          },
        };
        break;
      case 'drawingTracing':
        activity = {
          ...base,
          kind: 'drawingTracing',
          config: {
            mode: 'free',
            regionObjectId: '' as never,
            referenceStrokes: [],
            enforceOrder: false,
            enforceDirection: false,
            tolerancePx: 12,
            requiredCoverage: 0.9,
            requiredAccuracy: 0.8,
            brush: { color: '#8B7CF6', width: 8 },
            eraserAllowed: true,
          },
        };
        break;
      case 'coloring':
        activity = {
          ...base,
          kind: 'coloring',
          config: {
            regions: [],
            palette: ['#EF4444', '#FACC15', '#4ADE80', '#38BDF8', '#8B7CF6'],
            mode: 'free',
            fillTolerance: 0,
            undoAllowed: true,
            resetAllowed: true,
          },
        };
        break;
      case 'voiceAnswer':
        activity = {
          ...base,
          kind: 'voiceAnswer',
          config: {
            microphoneObjectId: '' as never,
            acceptedAnswers: [],
            language: doc.settings.language,
            recordingLimitMs: 10000,
            recognitionTimeoutMs: 12000,
            grading: 'transcript',
            playbackAllowed: true,
            textFallback: true,
          },
        };
        break;
      case 'puzzle':
        activity = {
          ...base,
          kind: 'puzzle',
          config: {
            pieces: [],
            allowRotation: true,
            snapDistance: 16,
            rotationToleranceDeg: 10,
            shuffle: true,
            lockCompleted: true,
          },
        };
        break;
      case 'interactiveStory':
        activity = {
          ...base,
          kind: 'interactiveStory',
          config: {
            choices: [],
            rememberChoices: true,
            allowPreviousChoices: true,
          },
        };
        break;
    }

    const startMs = Math.max(0, playheadMs);
    dispatch({
      type: 'addActivity',
      sceneId: activeSceneId,
      activity,
      range: { startMs, endMs: startMs + 33 },
    });
    selectActivity(id);
  };

  return (
    <div className="cs-panel-content">
      <div className="cs-panel-content__header">
        <h2 className="cs-panel-content__title">Activities</h2>
      </div>
      <div className="cs-panel-content__search">
        <input
          type="search"
          className="cs-panel-content__search-input"
          placeholder="Search 12 activity types…"
          aria-label="Search activities"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="cs-panel-content__list">
        {filtered.map((item) => (
          <button
            key={item.kind}
            type="button"
            className="cs-list-item"
            onClick={() => handleAddActivity(item.kind, item.name)}
          >
            <div className="cs-list-item__main">
              {item.icon}
              <div>
                <div className="cs-list-item__name">{item.name}</div>
                <div className="cs-list-item__meta">{item.desc}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
