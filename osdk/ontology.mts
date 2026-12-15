import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-haraedo under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCitizenIntakeRequest = defineObject({
  apiName: "CitizenIntakeRequest",
  displayName: "Citizen Intake Request",
  pluralDisplayName: "Citizen Intake Requests",
  description: "A citizen-submitted request for bulky-waste (sotai-gomi) disposal pickup.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citizenName: str(),
    pickupAddress: str(),
    itemCount: int(),
    estimatedVolumeCubicMeters: dbl(),
    submittedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingFacility = defineObject({
  apiName: "ProcessingFacility",
  displayName: "Processing Facility",
  pluralDisplayName: "Processing Facilitys",
  description: "A worldwide registry entry for a bulky-waste processing or treatment facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    countryCode: str(),
    dailyCapacityTons: dbl(),
    operationalSince: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchOrder = defineObject({
  apiName: "DispatchOrder",
  displayName: "Dispatch Order",
  pluralDisplayName: "Dispatch Orders",
  description: "An operator-generated dispatch order linking a citizen request to a vehicle and route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleId: str(),
    routeId: str(),
    assignedOperatorId: str(),
    scheduledPickupTime: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRoute = defineObject({
  apiName: "CollectionRoute",
  displayName: "Collection Route",
  pluralDisplayName: "Collection Routes",
  description: "A planned geographic route for bulky-waste collection vehicles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeName: str(),
    estimatedDurationMinutes: int(),
    totalStops: int(),
    lastUpdated: ts(),
    isOptimal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorAssignment = defineObject({
  apiName: "OperatorAssignment",
  displayName: "Operator Assignment",
  pluralDisplayName: "Operator Assignments",
  description: "An assignment record linking a field operator to a dispatch order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    operatorBadgeId: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isOnDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social-media post generated by the haraedo agent for citizen communication or status updates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    content: str(),
    publishedAt: ts(),
    engagementCount: int(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeRequestToDispatch = defineLink({
  apiName: "intakeRequestToDispatch",
  one: {
    object: objCitizenIntakeRequest,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchOrder,
    metadata: {
      apiName: "intakeRequest",
      displayName: "intakeRequest",
      pluralDisplayName: "intakeRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchToRoute = defineLink({
  apiName: "dispatchToRoute",
  one: {
    object: objDispatchOrder,
    metadata: {
      apiName: "collectionRoutes",
      displayName: "collectionRoutes",
      pluralDisplayName: "collectionRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRoute,
    metadata: {
      apiName: "dispatchOrder",
      displayName: "dispatchOrder",
      pluralDisplayName: "dispatchOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchToOperator = defineLink({
  apiName: "dispatchToOperator",
  one: {
    object: objDispatchOrder,
    metadata: {
      apiName: "operatorAssignments",
      displayName: "operatorAssignments",
      pluralDisplayName: "operatorAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorAssignment,
    metadata: {
      apiName: "dispatchOrder",
      displayName: "dispatchOrder",
      pluralDisplayName: "dispatchOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteToFacility = defineLink({
  apiName: "routeToFacility",
  one: {
    object: objCollectionRoute,
    metadata: {
      apiName: "processingFacilities",
      displayName: "processingFacilities",
      pluralDisplayName: "processingFacilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingFacility,
    metadata: {
      apiName: "collectionRoute",
      displayName: "collectionRoute",
      pluralDisplayName: "collectionRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeToSocialPost = defineLink({
  apiName: "intakeToSocialPost",
  one: {
    object: objCitizenIntakeRequest,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "intakeRequest",
      displayName: "intakeRequest",
      pluralDisplayName: "intakeRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveIntakeRequest = defineCreateObjectAction({
  objectType: objCitizenIntakeRequest,
  apiName: "approve-intake-request",
  displayName: "Approve Intake Request",
  description: "Approve a citizen's bulky-waste disposal request and mark it ready for dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citizenName: reqStr(),
    pickupAddress: reqStr(),
    itemCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateDispatchOrder = defineCreateObjectAction({
  objectType: objDispatchOrder,
  apiName: "create-dispatch-order",
  displayName: "Create Dispatch Order",
  description: "Generate a new dispatch order linking an approved intake request to a vehicle and route.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleId: reqStr(),
    routeId: reqStr(),
    assignedOperatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignOperator = defineCreateObjectAction({
  objectType: objOperatorAssignment,
  apiName: "assign-operator",
  displayName: "Assign Operator",
  description: "Assign a field operator to a dispatch order for execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    operatorBadgeId: reqStr(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteDispatch = defineCreateObjectAction({
  objectType: objDispatchOrder,
  apiName: "complete-dispatch",
  displayName: "Complete Dispatch",
  description: "Mark a dispatch order as completed after successful collection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleId: reqStr(),
    routeId: reqStr(),
    assignedOperatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterFacility = defineCreateObjectAction({
  objectType: objProcessingFacility,
  apiName: "register-facility",
  displayName: "Register Facility",
  description: "Add or update a processing facility entry in the worldwide registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    countryCode: reqStr(),
    dailyCapacityTons: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publish a social-media post generated by the haraedo agent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    content: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
