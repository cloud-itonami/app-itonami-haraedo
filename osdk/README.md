<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-haraedo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-haraedo-v1`
- **Display Name**: Haraedo Bulky-Waste Disposal Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `haraedoBulkyWasteToRepositoryAnchor` -> `gov.RepositoryAnchor`, `haraedoBulkyWasteToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CitizenIntakeRequest` (PK: `entityId`) — A citizen-submitted request for bulky-waste (sotai-gomi) disposal pickup.
- `DispatchOrder` (PK: `entityId`) — A logistics order coordinating vehicle and operator assignment for waste collection.
- `ProcessingFacility` (PK: `entityId`) — A registered facility for processing bulky-waste items globally.
- `CollectionRoute` (PK: `entityId`) — A planned geographic route for waste collection operations.
- `OperatorAssignment` (PK: `entityId`) — An assignment linking a human operator to a dispatch order.
- `SocialPost` (PK: `entityId`) — A published social media post related to waste disposal operations or citizen communications.
