/**
 * Decentralized Identity (DID) generator for TaxBridge
 * Generates DIDs for migrant tax identities following the W3C DID specification
 */

export interface DIDDocument {
  "@context": string[];
  id: string;
  controller: string;
  verificationMethod: VerificationMethod[];
  authentication: string[];
  assertionMethod: string[];
  service: ServiceEndpoint[];
  created: string;
  updated: string;
}

export interface VerificationMethod {
  id: string;
  type: string;
  controller: string;
  publicKeyMultibase: string;
}

export interface ServiceEndpoint {
  id: string;
  type: string;
  serviceEndpoint: string;
}

export interface MTICredentials {
  did: string;
  mti: string;
  homeCountry: string;
  foreignCountry: string;
  verificationMethods: VerificationMethod[];
}

/**
 * Generate a DID for cross-border tax identity
 */
export function generateDID(homeCountry: string, foreignCountry: string): { did: string; mti: string } {
  // Generate unique identifier
  const uniqueId = generateUniqueId();
  
  // Create DID following the format: did:taxbridge:{home-country}-{foreign-country}:{unique-id}
  const did = `did:taxbridge:${homeCountry.toLowerCase()}-${foreignCountry.toLowerCase()}:${uniqueId}`;
  
  // Generate Migrant Tax Identity (MTI) - human-readable identifier
  const mti = generateMTI(homeCountry, foreignCountry);
  
  return { did, mti };
}

/**
 * Generate a complete DID document
 */
export function generateDIDDocument(
  homeCountry: string,
  foreignCountry: string,
  controllerKeys?: { publicKey: string; privateKey: string }
): DIDDocument {
  const { did } = generateDID(homeCountry, foreignCountry);
  const now = new Date().toISOString();
  
  // Generate or use provided keys
  const keyPair = controllerKeys || generateKeyPair();
  
  const verificationMethod: VerificationMethod = {
    id: `${did}#key-1`,
    type: "Ed25519VerificationKey2020",
    controller: did,
    publicKeyMultibase: keyPair.publicKey
  };

  const didDocument: DIDDocument = {
    "@context": [
      "https://www.w3.org/ns/did/v1",
      "https://w3id.org/security/suites/ed25519-2020/v1",
      "https://taxbridge.org/did/v1"
    ],
    id: did,
    controller: did,
    verificationMethod: [verificationMethod],
    authentication: [verificationMethod.id],
    assertionMethod: [verificationMethod.id],
    service: [
      {
        id: `${did}#tax-service`,
        type: "TaxCredentialService",
        serviceEndpoint: `https://api.taxbridge.org/tax-credentials/${did}`
      },
      {
        id: `${did}#verification-service`,
        type: "VerificationService", 
        serviceEndpoint: `https://api.taxbridge.org/verification/${did}`
      }
    ],
    created: now,
    updated: now
  };

  return didDocument;
}

/**
 * Generate MTI credentials with all necessary information
 */
export function generateMTICredentials(
  homeCountry: string,
  foreignCountry: string,
  userDetails: {
    firstName: string;
    lastName: string;
    email: string;
    panNumber?: string;
    aadhaarNumber?: string;
    tinNumber: string;
    workPermitNumber?: string;
  }
): MTICredentials {
  const { did, mti } = generateDID(homeCountry, foreignCountry);
  const keyPair = generateKeyPair();
  
  const verificationMethod: VerificationMethod = {
    id: `${did}#key-1`,
    type: "Ed25519VerificationKey2020",
    controller: did,
    publicKeyMultibase: keyPair.publicKey
  };

  return {
    did,
    mti,
    homeCountry,
    foreignCountry,
    verificationMethods: [verificationMethod]
  };
}

/**
 * Validate a DID format
 */
export function validateDID(did: string): boolean {
  const didRegex = /^did:taxbridge:[a-z]{2}-[a-z]{2}:[a-zA-Z0-9]{21,}$/;
  return didRegex.test(did);
}

/**
 * Validate an MTI format
 */
export function validateMTI(mti: string): boolean {
  const mtiRegex = /^MTI-[A-Z]{2}-[A-Z]{2}-\d{4}-\d{4,6}$/;
  return mtiRegex.test(mti);
}

/**
 * Extract country codes from DID
 */
export function extractCountriesFromDID(did: string): { homeCountry: string; foreignCountry: string } | null {
  const match = did.match(/^did:taxbridge:([a-z]{2})-([a-z]{2}):/);
  if (!match) return null;
  
  return {
    homeCountry: match[1].toUpperCase(),
    foreignCountry: match[2].toUpperCase()
  };
}

/**
 * Resolve DID to DID Document (simulation)
 */
export async function resolveDID(did: string): Promise<DIDDocument | null> {
  if (!validateDID(did)) return null;
  
  const countries = extractCountriesFromDID(did);
  if (!countries) return null;
  
  // In a real implementation, this would query the blockchain or DID registry
  // For simulation, we generate a document
  return generateDIDDocument(countries.homeCountry, countries.foreignCountry);
}

/**
 * Generate a cryptographically secure unique identifier
 */
function generateUniqueId(): string {
  // In a real implementation, this would use cryptographic randomness
  // For demo purposes, we'll use a combination of timestamp and random data
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 15);
  return `${timestamp}${randomPart}`;
}

/**
 * Generate Migrant Tax Identity (MTI) - human-readable format
 */
function generateMTI(homeCountry: string, foreignCountry: string): string {
  const year = new Date().getFullYear();
  const randomNumber = Math.floor(Math.random() * 9000) + 1000; // 4-digit number
  return `MTI-${foreignCountry.toUpperCase()}-${homeCountry.toUpperCase()}-${year}-${randomNumber}`;
}

/**
 * Generate a key pair for DID authentication
 */
function generateKeyPair(): { publicKey: string; privateKey: string } {
  // In a real implementation, this would use actual cryptographic key generation
  // For demo purposes, we'll generate base58-encoded random strings
  const publicKey = `z${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
  const privateKey = `z${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
  
  return { publicKey, privateKey };
}

/**
 * Generate a verifiable credential for tax purposes
 */
export function generateTaxCredential(
  issuer: string,
  subject: string,
  credentialSubject: {
    mti: string;
    taxAmount: number;
    currency: string;
    taxType: string;
    issuingCountry: string;
    taxYear: number;
  }
) {
  const credential = {
    "@context": [
      "https://www.w3.org/2018/credentials/v1",
      "https://taxbridge.org/credentials/v1"
    ],
    id: `https://taxbridge.org/credentials/${generateUniqueId()}`,
    type: ["VerifiableCredential", "TaxPaymentCredential"],
    issuer,
    issuanceDate: new Date().toISOString(),
    credentialSubject: {
      id: subject,
      ...credentialSubject
    }
  };

  return credential;
}

/**
 * Country code mappings for validation
 */
export const SUPPORTED_COUNTRIES = {
  "IN": "India",
  "DE": "Germany", 
  "US": "United States",
  "GB": "United Kingdom",
  "FR": "France",
  "SG": "Singapore",
  "CA": "Canada",
  "AU": "Australia"
} as const;

/**
 * Check if a country is supported
 */
export function isSupportedCountry(countryCode: string): boolean {
  return countryCode.toUpperCase() in SUPPORTED_COUNTRIES;
}

/**
 * Get country name from code
 */
export function getCountryName(countryCode: string): string {
  return SUPPORTED_COUNTRIES[countryCode.toUpperCase() as keyof typeof SUPPORTED_COUNTRIES] || countryCode;
}
