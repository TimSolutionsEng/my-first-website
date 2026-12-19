# Software Engineering Progress — 19 December 2026

## Project: Divine Harvesters Church Website

### Events Management Implementation

Implemented an administrator Events Management page connected to Firebase Firestore.

### Features implemented

- Retrieve church events from Firestore.
- Create new events.
- Save newly created events as drafts.
- Edit existing events.
- Publish and unpublish events.
- Delete events.
- Display event status in the admin dashboard.
- Preserve event data after refreshing the page.

### Files involved

- `src/services/events.js`
- `src/pages/admin/ManageEvents.jsx`
- `src/pages/admin/ManageEvents.css`
- `src/App.jsx`
- `firestore.rules`

### Firebase integration

Created Firestore operations for:

- Retrieving events using `getEvents()`.
- Creating events using `createEvent()`.
- Updating events using `updateEvent()`.
- Changing publication status usin- Changing publication status usin- Changing publicalet- Changing publication status usin- Changing publication ste, time, location, image path, publication status, and timestamps.

### Testing completed

- Confirmed that newly- Confirmed that newly- Confirmed tshing.
- Confirmed that editing an event updates its stored information.
- Confirmed that publishing changes the ev- Confirmed that publishing changes theng- eturns the event to- Confirmed s.
- ESLint passed.
- Vite production build passed.- Vite production build passedne- Vite producti p- Vite production build passed.- Vite productto Firestore.
- Actual image uploads are not impleme- Actual icurrent form accepts an image path.
- Firebase Storage integration is plan- Firebase Storage integration is pge- Firebase Steds- Firebase Storage and security improvements.

### Development lesson

Firestore pFirestore pFirestore pFirestore pFirest sFirestore pFirhe interface immediately after successful database operations. SeparFirestore pFirestore pFirestore pFirestore pFirest sFirestore pFirhe interface immediately after successful database operations. SeparFirestore pFirestore pFirestore pFirestore pFirest sFirestore pFirhe interfac

## ## ## ## ## ## ## ##esters Church Website

### Events Management Security Review

ImpleImpleImpleImpleImpleImpleImpleImpleImpleImpleImpleImpleImpleImpl.
ImpleImpleImpleImpleImpleImpleImpleImpleImpleImpleImpleImpleImpleImpl.
terface immediately after successful database usterface immediacognized administrator roles:

- `super_admin`
- `content_admin`

Current intended access:

- Administrators can read all events, including d- Administrators can read all events, including d- Administrators can read all  and - Administrators can read all events, including d- Administrators can read all events, including d- Administrators can read all  and -  to check the authenticated user's role.

The events rules were deployed successfully to Firebase.

### Security testing and observations

- Event creation was tested while signed in as an administrator.
- Event editing was tested.
- Publishing and unpublishing were tested.
- Data persistence was verified after refreshing the page.

These tests confirm the administrator wThese tests confirm the administrator wThesete security assessment.

### Remaining se### Remaining se### Remaining se### Remaining se### Remaining se### Rat### Remaining se### Remaining se### Remaining se### Remaining se### R role should have permission to delete events.
3. Test access using an unauthenticated visitor.
3. Test access using a non-administ3. Test access using firm 3. Test access using a non-administ3. Test access using firm 3. Test access using a non-administ3. Test access using firm 3. Test access using a non-administ3. Test access using firm 3. Test access using a non-administ3. Test access using firm 3. Test access using a non-administ3. Test access using firm 3.nt security observation

The current administrator create andThe current administrator create andn `The current administrator create andThe current administrator c permissions are required befoThe current administrator create andThe cioThe current administrator create andThe current administrator workflow is operational. Further security testing and rule hardening remain necessary before deployment.
