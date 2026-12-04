# RUDY Observatory — Angular pilot

This local pilot covers Home → Semantic 3D Mapping → Dataset or Interactive Map, plus About and contact. It is not deployed. The UI follows a plain research catalogue layout, with direct paths from the home page to the dataset and map. The earlier schematic is retained in source history.

## Run

Use Node 22.22.3+, 24.15+, or 26.x. Open this folder in Cursor, then run:

```sh
npm ci
npm start
```

Open http://127.0.0.1:4200. Run `npm run build` for a production bundle. To run the browser checks after building: `export PLAYWRIGHT_BROWSERS_PATH="$PWD/.tmp/browsers"`, then `npx playwright install chromium --only-shell` and `npm run check`. Host `dist/observatory/browser/` on a static server. Relative base paths and hash routes support subdirectory hosting; test at the actual staging address before publication.

## Content and data boundaries

- `src/catalogue.ts` is the source of project credits, copy and output links. Use the same structure for additional projects when their material has been approved.
- AURIN is the only source for dataset access. The pilot does not proxy, mirror or invent values, resolution, time coverage, units, licence or citation. Verify metadata and public download availability before adding a direct file link.
- Cesium is external. The iframe only loads upon explicit click. The map page preserves a direct new-tab fallback regardless of the iframe result.
- Treat pan/zoom rendering, palette/legend semantics, value picking and temporal slider as acceptance checks on the real viewer and source layers, not completed native Angular features. Verify which layers are dated and queryable. No placeholder environmental values or fake controls.
- Confirm project credits, portal contact, reuse permissions, deployment owner and preferred RMIT hosting before release. Physics-based and multi-scale digital twins are out of pilot scope.
- Requirements: pinned [RUDY Work chat](https://chatgpt.com/c/6b12aeec-7618-83ec-8659-fd09d679d359), attached Word brief, pages 1–3. Official current links are kept in the catalogue.

