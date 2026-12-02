import { createRoot } from 'react-dom/client';
import { migrateProjectDocument } from '../../domain/migrations';
import { LessonPlayer } from './LessonPlayer';
import '../../styles/main.scss';
import '../../components/ui/ModalDialog.scss';

async function start() {
  const root = createRoot(document.getElementById('root')!);
  try {
    const response = await fetch('./lesson.json');
    if (!response.ok) throw new Error('Could not load lesson.json.');
    const result = migrateProjectDocument(await response.json());
    if (!result.ok || !result.document) throw new Error('The lesson is invalid.');
    const project = result.document;
    document.title = project.name;
    document.documentElement.lang = project.settings.language;
    root.render(<LessonPlayer project={project} mode="player" />);
  } catch (error) {
    root.render(<p role="alert">{error instanceof Error ? error.message : 'Could not open lesson.'}</p>);
  }
}

void start();
