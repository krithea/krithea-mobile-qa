"""Types one approved Krithea QA secret into the currently focused field.

The value is read from the runner environment and is never printed. The agent may
request only the symbolic names below, so it cannot inspect arbitrary secrets.

Usage:
  python3 scripts/web/type_secret.py email
  python3 scripts/web/type_secret.py password
"""

import os
import sys

from browser import call


SECRETS = {
    "email": "KRITHEA_QA_EMAIL",
    "password": "KRITHEA_QA_PASSWORD",
}


def fail(message):
    print("failed: " + message)
    raise SystemExit(1)


if len(sys.argv) != 2 or sys.argv[1] not in SECRETS:
    fail("use only email or password")

label = sys.argv[1]
value = os.environ.get(SECRETS[label], "")
if not value:
    fail(f"QA {label} secret is not configured")

result = call("type", value)
if result.get("error"):
    fail(result["error"])
if not result.get("focused"):
    fail("no field has the focus; tap the field first")

print(f"typed QA {label}; verify the field state on the next screenshot")
