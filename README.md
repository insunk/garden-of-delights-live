# The Garden of Delights: live exhibition views

Built files only (no source code). The work is a real-time generative simulation; every page load starts a new run.

## Links

| Screen | Content | URL |
| --- | --- | --- |
| Entrance wall | Paradise | https://insunk.github.io/garden-of-delights-live/?surface=wall |
| Cube side 1 | Punishment | https://insunk.github.io/garden-of-delights-live/?surface=cube4 |
| Cube side 2 | Observation | https://insunk.github.io/garden-of-delights-live/?surface=cube1 |
| Cube side 3 | Prediction | https://insunk.github.io/garden-of-delights-live/?surface=cube2 |
| Cube side 4 | Reward | https://insunk.github.io/garden-of-delights-live/?surface=cube3 |
| All five in one page | | https://insunk.github.io/garden-of-delights-live/ |
| Studio (editor) | | https://insunk.github.io/garden-of-delights-live/studio.html |

Add `&seed=7` to a view link to fix the random seed.

## Changing the exhibition settings (no rebuild)

All five views read one shared file in this repository: `exhibition-preset.json`.

1. Open the studio link, adjust the parameters, and in the Presets panel press "export current settings as file".
2. Rename the downloaded file to `exhibition-preset.json`.
3. On this repository's GitHub page: Add file > Upload files, drop the file in, Commit changes (it replaces the old one).
4. Wait about one to two minutes for GitHub Pages to publish, then reload each view (Ctrl+Shift+R).

Notes:
- Delete `exhibition-preset.json` to return every view to the approved original artwork.
- `exhibition-preset-camera-wander.json` is the same preset with the slow wall camera movement. To use it,
  upload a copy of it named `exhibition-preset.json`.
- If the file is not valid JSON the views fall back to the approved artwork.
- The studio edits only what you see in your own browser until you export and upload the file.
- Earlier versions of the file stay in this repository's history (Commits) and can be restored from there.

## Offline

Download this repository (Code > Download ZIP) and follow `START.txt`.
