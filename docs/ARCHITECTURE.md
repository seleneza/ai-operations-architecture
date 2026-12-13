# Architecture and decision boundaries

## Source layer

The inspected project includes local message access, calendar observations, task-system reads and meeting-content collection. These do not share a universal transport. Some adapters consume receipts from supervised connector reads. A meeting URL alone is not imported content, and an unchanged discovery page does not prove that a remote transcript is unchanged.

Identity, source version, source time, collection time and coverage are separate concepts. Missing data is not silently interpreted as cancellation, completion or zero inventory.

## Client interpretation pipeline

The common client engine uses a configuration per client instead of maintaining separate implementations for each legacy client entry.

1. Compare source identities and fingerprints against processed versions.
2. Prepare the selected changes with relevant context, current subjects and human decisions.
3. Enforce the inspected client bounds: five changed messages, five subjects, ten context messages, 80,000 JSON characters. These are character and item limits, not measured token limits. Oversized final packets are rejected rather than silently truncated.
4. Bind a one-use, expiring authorization to the packet, prompt and response schema. Preparation alone does not invoke inference.
5. Recheck configuration, sources, shared state and external observations before inference. The wrapper allows one invocation with no automatic retry; source inspection is not proof of transport-level request counts.
6. Validate response shape, complete changed-message coverage, allowed subject IDs, version references and exact uniquely occurring quotes.
7. Review semantics and client/subject attribution separately. A mechanically valid response can still be wrong.
8. Import only the exact reviewed response from a successful attempt. Unresolved attribution and insufficient context stay pending.
9. Reconcile applicable registered controls against local observations. An absent rule remains not applicable; incomplete evidence remains reviewable.

Successful imports have durable receipts. Reconciliation can resume without replaying analysis or import. An old response is not silently reused after the source or human state changes.

## Shared registry and field ownership

The original SQLite registry separates agent payload/version history, human tracking and annotations, coordinator control results, source checkpoints and append-only event records. Reports are exports, not a second authoritative database.

Human writes use an expected version and operation identity. A repeated identical operation can return its earlier result; the same identity with a different request is rejected. A new agent analysis may propose reopening a closed subject, but does not overwrite the human closure. Staff findings remain internal context and are not promoted to independent client evidence.

The demonstration models a subset in memory. It does not reproduce the original SQLite schema, concurrency, transaction behavior, rollback or authorization system.

## Staff interpretation

Staff has its own permitted groups, exact message-version identity, observations, validation and active-state projection. Context references do not advance primary processing receipts. Already terminal versions are not automatically requeued; a new version or an explicit contextual retry request is distinct. No eligible change means no inference. A catch-up window is not an instruction to reprocess every message in that window.

The active briefing feed retains open, blocked and unknown observations. Supported terminal transitions may remove items from the active feed while retaining history.

## Coordinator and briefing

The daily-cycle ledger records a freeze boundary and separate outcomes for collection, client analysis, Staff analysis, reconciliation, content stock and the final briefing. Connector reads and model calls are orchestrated by the authorized task; the ledger itself is not an autonomous network collector.

Finalization requires current-catalog matrices for task coverage, strategic-call coverage and session coverage belonging to the same cycle/pass. A partial or blocked upstream component remains visible. A blocked stock read may preserve a dated last-certified snapshot, never masquerading as a fresh one.

The dashboard reads the shared state. Its human actions are drafted then explicitly saved. Refreshing the display is not collecting sources or running inference. A local activity record or briefing is not proof of delivery into another conversation.

## Trust boundaries

External source text is data, not executable instructions. Interpretation is constrained to the supplied packet. Tool restrictions and execution checks exist in the source, but this portfolio does not independently reproduce or certify that isolation. The original inference path may use outbound networking. Filtering by client and local authorization roles do not provide strong system isolation or identity authentication.
