# Security Specification

## 1. Data Invariants
- **Users**: A user document must have its ID matching the authenticated user's ID (`request.auth.uid`), and `email` must match the authenticated user's email.
- **Compositions**: Alloy design configurations are strictly owned and writable by their creator. The elements must be a list containing valid keys.
- **History Logs**: A snapshot of a composition state can only be saved and seen by the user who owns it. It stores the timestamp of the simulation.
- **Research Papers**: A paper cannot be uploaded or learned without a valid ownerId linking to the authenticated session.
- **Extracted Properties**: Derived attributes are bound to a verified uploaded academic paper ID (`sourceId`) and the user's `ownerId`.

---

## 2. The "Dirty Dozen" Malicious Payloads

### Payload A: Spoof User Creation
Setting user ID that does not match authenticated user `request.auth.uid`.
```json
{
  "userId": "attacker-uid",
  "email": "victim@gmail.com"
}
```

### Payload B: Privilege Escalation
Adding custom privilege/admin key to user profile (Self-Assigned Role).
```json
{
  "userId": "user-uid",
  "email": "user@gmail.com",
  "role": "admin"
}
```

### Payload C: Cross-Tenant Composition Theft (Create)
Attempting to save a composition with an `ownerId` belonging to another user.
```json
{
  "id": "COMP-123",
  "name": "Intruder Composite",
  "elements": [{"symbol": "Al", "percentage": 100}],
  "ownerId": "victim_uid"
}
```

### Payload D: Ghost Update
Updating composition fields restricted to system indices (e.g. altering the immutable `ownerId`).
```json
{
  "id": "COMP-123",
  "name": "Updated by Hacker",
  "elements": [{"symbol": "Al", "percentage": 100}],
  "ownerId": "hacker_uid"
}
```

### Payload E: Material Poisoning (Extreme Lengths)
Injecting raw, oversized string into element symbols to initiate Denial-of-Wallet resource depletion.
```json
{
  "id": "COMP-123",
  "name": "Poison Metal",
  "elements": [{"symbol": "AL-EXTREME-PADDING-AL-EXTREME-PADDING-AL-EXTREME-PADDING", "percentage": 100}],
  "ownerId": "hacker_uid"
}
```

### Payload F: Invalid Percentage Composition bounds
Creating an alloy where percentage elements do not match realistic boundaries.
```json
{
  "id": "COMP-123",
  "name": "Explosive Blend",
  "elements": [{"symbol": "Al", "percentage": -50.0}],
  "ownerId": "hacker_uid"
}
```

### Payload G: Splicing Orphaning Log Capture
Synchronizing simulation results on behalf of and under another account's space.
```json
{
  "id": "LOG-001",
  "timestamp": "12:00:00",
  "composition": {
    "id": "COMP-123",
    "name": "Alloy v1",
    "elements": []
  },
  "ownerId": "victim_uid"
}
```

### Payload H: Spurious Paper Injection
Trying to inject synthetic learn profiles or academic summaries to contaminate lab indices.
```json
{
  "id": "PAPER-HACK",
  "title": "Malicious Academic Infiltration",
  "content": "Faking thermal decay indices",
  "status": "learned",
  "ownerId": "victim_uid"
}
```

### Payload I: Toxic Extracted Values
Manipulating youngsModulus or physical limits value fields past absolute mechanical boundaries.
```json
{
  "material": "Unobtanium",
  "property": "Hardness",
  "value": 99999999.9,
  "unit": "GPa",
  "sourceId": "foreign-paper-id",
  "ownerId": "attacker_uid"
}
```

### Payload J: Tampering Learned State Direct
Overriding automated analytical results or status strings by client manipulation.
```json
{
  "id": "PAPER-999",
  "title": "Some paper",
  "status": "error",
  "content": "AI failure",
  "ownerId": "attacker_uid"
}
```

### Payload K: Chronological Spoofing / Client-Side Timestamping
Setting manual `createdAt` timestamps instead of utilizing absolute `request.time`.
```json
{
  "id": "COMP-777",
  "name": "Timeless Composite",
  "elements": [],
  "ownerId": "attacker_uid",
  "createdAt": "2000-01-01T00:00:00"
}
```

### Payload L: Broad Query Scraping / Identity Leakage
Client attempting to fetch index parameters of all components with blanket lookup filters.
```
Query: collection("compositions") - without filtering active where("ownerId", "==", current_user)
```

---

## 3. The Rules Spec
The rules are validated through our multi-phase security schema checking. See `/firestore.rules` for the complete ruleset.
