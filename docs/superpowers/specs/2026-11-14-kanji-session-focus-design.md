# Kanji catalog — Session Focus

The user selected option 2 and explicitly requested implementation of `docs/mockups/kanji-homepage/02-session-focus.png`. This approved composition extends Airy Focus; shared tokens and offline fonts stay authoritative.

Show real course progress and a native selector for all 20 units above a 55/45 workspace. The left column contains the actual session status and five character rows with authored meanings and bundled KanjiVG stroke counts. The right column previews the selected character, On/Kun references and its first contextual word/reading/sentence/translation. Use the mockup's open contextual row and sky animation note. Animation itself stays in Reading Workspace.

Character selection is read-only. Exactly one primary session entry opens Reading Workspace, resumes unfinished saved practice, or reopens completed material without creating a retake. The existing explicit-import list remains reachable through Lihat daftar kanji. Units 02–20 stay readable English references without learning/import controls. Settings and track switches retain mounted preview state; unit navigation handles stale responses and retry. Compact windows stack columns in the ordinary page scroll flow.

Approaches: option 1 emphasized a character gallery; option 3 emphasized an expanding unit index. The user chose option 2's familiar Session Focus list/preview layout. Implementation uses a focused KanjiHome component alongside VocabularyHome, sharing existing navigation callbacks and token roles. No curriculum, grading, schema/API, credentials, AI, EPUB or FSRS changes.
