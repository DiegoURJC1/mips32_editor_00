import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { selectProjectData, useProjectStore } from '@/store/project/projectStore';
import { parseProjectFile, serializeProject } from '@/store/project/serialization';
import { useUiStore } from '@/store/uiStore';
import { downloadText, pickTextFile } from '@/utils/download';

export const PROJECT_FILE_NAME = 'mips32-project.json';

/** Export, import and reset of the whole project, with user feedback. */
export function useProjectFile() {
	const { t } = useTranslation();
	const notify = useUiStore((state) => state.notify);
	const loadProject = useProjectStore((state) => state.loadProject);
	const resetProject = useProjectStore((state) => state.resetProject);

	const exportProject = useCallback(() => {
		downloadText(
			serializeProject(selectProjectData(useProjectStore.getState())),
			PROJECT_FILE_NAME,
			'application/json',
		);
		notify(t('project.exported'), 'success');
	}, [notify, t]);

	const importProject = useCallback(async () => {
		const text = await pickTextFile('application/json,.json');
		if (text === null) return;
		const project = parseProjectFile(text);
		if (!project) {
			notify(t('project.importError'), 'error');
			return;
		}
		loadProject(project);
		notify(t('project.imported'), 'success');
	}, [loadProject, notify, t]);

	const reset = useCallback(() => {
		resetProject();
		notify(t('project.resetDone'), 'success');
	}, [notify, resetProject, t]);

	return { exportProject, importProject, resetProject: reset };
}
