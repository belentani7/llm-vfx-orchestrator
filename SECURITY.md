# Security policy

## Supported versions

Only the code on the default branch of this repository receives security
fixes. Historical commits, forks and copies hosted elsewhere are unsupported
and unauthorised.

## Reporting a vulnerability

Do not open a public issue. Use GitHub private vulnerability reporting:

    Security -> Advisories -> Report a vulnerability

Include the affected file or endpoint, a reproduction, the impact you believe
it has, and any proof of concept. Encrypt or redact real customer data.

You can expect an acknowledgement within 72 hours and a remediation plan
within 10 working days for confirmed issues.

## Scope

In scope: authentication and authorisation flaws, injection, server-side
request forgery, secrets exposure, broken access control, unsafe deserialisation,
dependency vulnerabilities reachable from production code, and privacy defects
that expose end-user data.

Out of scope: automated scanner output without a working proof of concept,
missing security headers on non-production deployments, social engineering, and
denial of service through volumetric traffic.

## Commitment

No legal action will be taken against researchers who act in good faith, stay
within the scope above, avoid privacy violations and data destruction, and give
reasonable time to fix the issue before any disclosure.

## Disclosure

Confirmed vulnerabilities are documented in the repository advisory and, where
relevant, in CHANGELOG.md. Credit is given unless anonymity is requested.
