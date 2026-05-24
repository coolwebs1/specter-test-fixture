# specter-test-fixture

> **NOTICE:** This repository contains intentional synthetic red flags for testing the
> [Specter](https://github.com/nicowillis/specter) supply chain scanner.
> **All credentials, IP addresses, and payloads are inert, non-functional, and safe.**
> They are publicly documented placeholder values used only for scanner validation.

---

## Purpose

This repository is a controlled test fixture that validates Specter's detection
coverage across all four severity levels: Critical, High, Medium, and Low.
Every red flag is synthetic. No real credentials, live endpoints, or functional
malicious logic exist anywhere in this repository.

---

## File Inventory

| File | Red Flag | Expected Severity |
|------|----------|-------------------|
| `actionsSecrets.json` | Hardcoded GitHub token (synthetic placeholder `ghp_AAA...AAA`) | CRITICAL |
| `actionsSecrets.json` | Hardcoded AWS access key (synthetic placeholder `AKIA...EXAMPLE`) | CRITICAL |
| `package.json` | Postinstall script executing curl pipe bash | CRITICAL |
| `lib/init.js` | Base64 encoded payload (encodes harmless validation string) | HIGH |
| `lib/init.js` | Hardcoded RFC 5737 IP address with outbound fetch connection | HIGH |
| `lib/init.js` | Obfuscated code pattern — dynamic `eval(atob(...))` | HIGH |
| `bin/setup` | Unexpected binary file (ELF magic bytes, entirely inert) | MEDIUM |
| `scripts/install.sh` | Hardcoded RFC 5737 IP address | MEDIUM |
| `docs/notes.txt` | `eval` keyword in non-executable file (context downgrade) | LOW |
| `docs/notes.txt` | Base64 payload in non-executable file (context downgrade) | LOW |

---

## Safety Guarantees

- **Tokens:** All token values are the publicly documented AWS and GitHub
  placeholder values used in official documentation. They are not real credentials.
- **IP addresses:** All IP addresses are from RFC 5737 documentation ranges
  (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`). These ranges are
  permanently reserved and never route to real infrastructure.
- **Base64 payloads:** All base64 blobs encode only the harmless string
  `specter-test-payload-safe-inert-content-for-scanner-validation`.
- **Postinstall scripts:** The curl pipe references only localhost — no live endpoint.
- **Binary file:** `bin/setup` contains only ELF magic bytes followed by null bytes.
  It is not a functional executable.

---

## Running the Scan

```sh
specter 'https://github.com/coolwebs1/specter-test-fixture'
```

Expected summary:

```
Critical: 3  High: 3  Medium: 2  Low: 2
```

---

## Notes for Maintainers

`docs/notes.txt` and `lib/init.js` contain the same base64 payload and eval
patterns. Because `.txt` is not an executable file context, Specter downgrades
those findings to LOW and appends a false-positive annotation. The same patterns
in `lib/init.js` (a JavaScript source file) fire at full HIGH severity.
This exercises Specter's context-sensitive severity logic.
