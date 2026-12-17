# Cybersecurity Progress — 17 December 2026

## Focus
Blue-team security awareness and application security foundations.

## Work completed

No dedicated hands-on cybersecurity exercise or security assessment was completed during this session.

However, the website development introduced several security concepts worth tracking:

### 1. Authentication
- Reviewed the role of Firebase Authentication in verifying user credentials.
- Established that successful login alone must not grant administrator access.

### 2. Authorisation
- Introduced Firebase custom claims for administrator role verification.
- Established that administrator privileges must be assigned through a trusted process.
- Identified the need to protect administrator routes and resources.

### 3. Database security
- Identified that the existing Firestore security rules have expired.
- Established that new restrictive rules must be designed before enabling database operations.
- Existing visitor statistics must be preserved when updating database rules.

## Security work still outstanding

-  investigate dependency vulnerabilities.
- Review the authentication implementation.
- Review administrator authentication and authorisation controls.
- Implement and test protected routes.
- Review Firestore security rules.
- Verify that unauthorised users cannot access administrator data.
- Review Firebase Storage security rules before enabling uploads.
- Document findings, risks, remediation and retesting evidence.

## Next cybersecurity session

Conduct a practical application security review of the Divine Harvesters website.

The exercise should include:

1. Dependency vulnerability assessment 
2. Authentication and authorisation review.
3. Access-control testing.
4. Firestore security-rule assessment.
5. Documentation of findings and recommended fixes.

## Learning objective

Develop practical blue-team skills by identifying, analysing, documenting and helping remediate security weaknesses in a real software project.

**Status:** Security assessment pending. No vulnerabilities have been confirmed or reported from a hands-on assessment in this session.