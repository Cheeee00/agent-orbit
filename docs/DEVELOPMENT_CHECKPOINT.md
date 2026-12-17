# Development checkpoint — V0.6

This checkpoint records the state of the public, synthetic-data prototype. It does not contain private source documents, real session identifiers, proprietary datasets or internal configuration.

## Baseline

- Verified main commit before this checkpoint: `29f6635bb21cc4f56b1b68c2fe600cb841777f0c`.
- GitHub Pages build and deployment for that commit completed successfully.
- TriBody-derived orbital renderer, six selectable avatars, TARS default and Three.js animation integration, warm workbench theme and static synthetic demonstration data are in the repository.
- The demo provides a browser snapshot and SQLite initialization SQL; the website does not run a live backend. Browser-level visual acceptance of all avatars remains outstanding.

## Next milestones

| Version | Goal |
| --- | --- |
| V0.7 | Independent SQLite service, schema migration and TaskTrace CLI, automated tests |
| V0.8 | Agent registry and generated address book |
| V0.9 | Hook policy abstraction and first Harness adapter |
| V0.10 | Durable messaging, acknowledgements, idempotency and recovery |
| V0.11 | Additional Harness adapters |

The intended orchestration pattern is direct dispatch to responsible agents, shared task records, independent oversight and evidence-based acceptance. The current Pages prototype illustrates this pattern but does not execute it.

## Recovery and data governance

The source of truth for the public prototype is Git history. Use `demo/seed.sql` and `demo/data.js` for synthetic demonstration data. Keep original reference material in authorized private storage, outside this public repository. Only independently created or appropriately licensed and approved material should be published. Preserve third-party notices.
