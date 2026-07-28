# Public release sanitization

Checked: 2026-07-28

This repository contains only the public motion atlas, its machine-readable contracts, preview assets, and release documentation.

Checks performed before release:

```bash
rg -n -i "API_KEY|SECRET|TOKEN|PRIVATE KEY|BEGIN RSA|BEGIN OPENSSH|助记词|私钥|keystore|\\.env" .
rg -n "OpenClaw|桐生|风间|春日|真岛吾|胜熙|秋山|八神" .
rg -n "/Users/|/Desktop|\\.claude|\\.openclaw|shared-knowledge" .
```

Results:

- no credentials, keys, wallet material, or environment files;
- no customer names or customer data;
- no private filesystem paths;
- no internal role names or private operating context.

Known boundary:

- The repository is a semantic reference and browser gallery.
- “Ready” means a browser demo and a complete contract are included.
- Recipe and external-runtime items are explicitly labeled.
