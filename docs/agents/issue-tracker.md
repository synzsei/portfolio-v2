# Local Markdown issue tracker

Use one directory per feature under `.scratch/<feature>/`.

- Store the spec in `spec.md`.
- Give each ticket its own file in `issues/<NN>-<slug>.md`, starting at `01`.
- Put `Status:` near the top using a label from `triage-labels.md`.
- Append discussion under `## Comments`.

To publish, create the appropriate file and any missing directories.
To fetch, read the referenced path or find the numbered ticket within the feature.

## Wayfinder

Keep the map in `.scratch/<effort>/map.md` with sections for Notes,
Decisions so far, and Fog. Use one numbered issue file per question.

- Set `Type:` to `research`, `prototype`, `grilling`, or `task`.
- List dependencies near the top as `Blocked by: 01, 02`.
- Pick the lowest-numbered open, unclaimed ticket whose blockers are all resolved.
- Save `Status: claimed` before starting work.
- Append the answer under `## Answer` and set `Status: resolved`.
- Add a summary and link under `## Decisions so far` in the map.
