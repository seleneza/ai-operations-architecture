# Evidence and scope

Inspected locally on 13 December 2026. Source aliases below deliberately omit the private project prefix. No live collector, model execution, operational migration or production write was launched for this case study.

| Claim | Inspected source anchor | Evidence level |
| --- | --- | --- |
| Shared client engine, bounded selection and current human decisions | `client-engine/selection.py`, `build`, lines 48–99 | Code inspection |
| Expiring, one-use exact-packet authorization and preflight stability | `client-engine/engine.py`, lines 24–117 | Code inspection |
| Exact review and source stability before import | `client-engine/engine.py`, `import_response`, lines 150–229 | Code inspection |
| Stage-specific resumption and no automatic inference retry | `client-engine/workflow.py`, `step`, lines 33–93 | Code inspection |
| Exact citation and coverage checks | `client-engine/contract.py`, lines 5–9 and 11–37 | Verbatim extraction plus synthetic tests |
| Bounded batch proposal | `client-engine/selection.py`, lines 101–120 | Verbatim extraction plus synthetic test |
| Human decisions preserved by agent updates | `registry/registry.py`, lines 162–245 | Code inspection; reduced demonstration separately tested |
| Staff exact-version eligibility and terminal handling | `staff-agent/incremental_cycle.py`, lines 56–106 | Code inspection |
| Staff response references and transport metadata checks | `staff-agent/validate_semantic_response.py`, lines 111–175 | Code inspection |
| Three same-cycle, current-catalog matrices before briefing | `coordinator/daily_cycle.py`, lines 148–225; `kbr_matrix_producer.py`, lines 52–103 | Code inspection |
| Supervised meeting receipts and source limitations | Meeting collector README | Documentation inspection |
| Dashboard draft/save separation and shared read interface | Dashboard README and registry reader | Documentation and code inspection |

The four functions in `src/original_functions.py` have unchanged function text. The imports, `HASH` helper and surrounding standalone module are new. `SOURCE_MAP.json` records the original function text hashes. The schema validator supports the subset used by this contract; it is not a general-purpose implementation of all JSON Schema features.

The original batch planner creates proposals. Its output is not an authorization or a fully validated packet; final preparation enforces context and size limits. No broad claim that the planner alone enforces every possible input bound is made.

The fixtures, `DemoRegistry`, scenario engine, browser design and explanatory prose are new. No model response was produced during this work. All eight scenarios are demonstrations, not historical incidents or evidence of runtime accuracy. Twelve tests cover the original subset and new reduced harness only, not the production integrations, transport restrictions, database locking or scheduling.

Documentation contains historical phases. Old client counts and historical claims that a component was not yet connected were not generalized into current runtime claims. The current scripts were used for the client pipeline and briefing receipt gates. Live deployment and current collector health were not audited.

## Publication review

No original databases, runtime packets, transcripts, client configurations, source screenshots, contacts or credential stores are included. Screenshots, if added, must show this fictional demo only. Source provenance uses neutral module aliases, not links or paths into the private workspace. No original git history is copied. Publication remains pending user review.


## Owner-reported time saving

Reduced my time spent on operations by approximately 20%. Reported from my own operational use; not independently benchmarked by this fictional demo. Reported by the project owner on 13 December 2026. No timing logs or independent benchmark were supplied for this figure.
