# Cybersecurity Progress — 19 December 2026

## Project: Divine Harvesters Church Website

### Events Management Security Review

Implemented Firestore security rules for the church events collection.

### Current access controls

The events collection uses administrator role checks based on Firebase Authentication custom claims.

Recognized administrator roles:

- `super_admin`
- `content_admin`

Current intended access:

- Administrators can read all events, including drafts.
- Public visitors can read published events.
- Administrators can create and update events.
- Administrators can delete events.

### Security implementation

The Firestore rules use an `isAdmin()` helper function to check the authenticated user's role.

The events rules were deployed successfully to Firebase.

### Security testing and observations

- Event creation was tested while signed in as an administrator.
- Event editing was tested.
- Publishing and unpublis- Publishing and unpublis- Publishing and unpublis- Publishing and uhe- Publishing and unpublis- Publishing and tor w- Publishing and unpublis- Publishing and uete security assessment.

### Remaining se### Remaining se### Remaining se### Remaining se### Remaining seds, data types, and document contents### Remaining se### Remaining se### Remaining se### Remaining se### Remaining seds, data types, ands using an unauthenticated visitor.
### Remaining  u### Remaining inistrator account.
5. Confirm 5. Confirm 5. Confirm 5. Confirm 5. Confirm 5. Confirmrs.
6. Ensure public event queries request only published events.
7. Review Firebase Storage s7. Review Firebase Storage s7. Reve uploads.
8. Ensure administrat8. Ensure administrat8. Ensure administrat8. Ensure administrat8. Ensure administrat8. Ensrtant security observation

The current administrator create and update rules use the broad condition `The current administrator create and update rules use the broic pThe current administratorefoThe current administrator create and update rules use the broad condition `The current administrator create and update rules use the broic pThe current administratorefoThe current administrator create and unt.
