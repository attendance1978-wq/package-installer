# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 1.x     | ✅ Active support  |

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not** open a public GitHub issue.

Instead, report it privately by emailing the maintainer directly or using GitHub's private vulnerability reporting feature.

Please include:
- A description of the vulnerability
- Steps to reproduce
- Potential impact
- Any suggested fix (optional)

You can expect a response within **72 hours**. We take all security reports seriously and will work to address confirmed vulnerabilities promptly.

## Security Best Practices for Users

- Always install packages from trusted sources
- Review `package.json` before running `pkg-install install`
- Run `pkg-install` with least privilege (avoid `--global` unless necessary)
- Keep `package-installer` updated to the latest version:

```bash
npm update -g package-installer
```