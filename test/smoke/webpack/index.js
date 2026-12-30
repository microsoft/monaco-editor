import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
import * as json from 'monaco-editor/esm/vs/languages/features/json/register';

// expose the monaco API as a global for tests
window.monacoAPI = { ...monaco, json };
