# Authority-
Passwords Attacks Multi factor authentication. 
# AUTHORITY
### The Science of Authentication, Password Security & Multifactor Authentication

> Understand how digital identities are protected, how authentication systems are attacked, and how modern security mechanisms defend our digital lives.

---

# 1. Project Vision

Build a visually extraordinary, interactive educational website dedicated to understanding password attacks, authentication mechanisms, password security, and multifactor authentication (MFA).

The platform should teach everything from fundamental password concepts to advanced authentication architecture.

This is not supposed to be another boring cybersecurity documentation website.

It should be an immersive learning experience that makes visitors curious about how authentication works behind the scenes.

A visitor should be able to start with a simple question:

**"How does a website know that I am actually me?"**

And gradually understand:

- How passwords work.
- How passwords are stored.
- How attackers compromise passwords.
- How authentication vulnerabilities emerge.
- How multifactor authentication works.
- How cryptographic mechanisms protect authentication.
- How organizations design secure authentication systems.
- How passwordless authentication is changing the future.

The ultimate objective is to make visitors genuinely knowledgeable about digital identity and authentication security.

# 2. Design Philosophy

Visual quality is a major priority.

Create an exceptionally beautiful, colorful, modern, and immersive educational website.

Do not default to dark mode.

The primary design direction should be a sophisticated LIGHT THEME with vibrant colors, elegant gradients, beautiful typography, and carefully designed illustrations.

## Visual Identity

Use a visual identity inspired by:

- Apple product websites.
- Linear's interface design.
- Stripe's technical illustrations.
- Vercel's minimalism.
- Modern interactive educational platforms.
- High-quality cybersecurity dashboards.

### Color Palette

Use a harmonious combination of:

- Warm ivory backgrounds.
- Electric blue.
- Vibrant violet.
- Coral orange.
- Emerald green.
- Soft lavender.
- Sky blue.
- Subtle pink gradients.

Different learning modules should have their own visual identities.

For example:

| Module | Visual Identity |
|---|---|
| Password Fundamentals | Blue |
| Password Attacks | Coral / Red |
| Password Storage | Violet |
| MFA | Emerald |
| Cryptography | Indigo |
| Authentication Protocols | Cyan |
| Passwordless Authentication | Purple |

### Design Requirements

1. Use generous whitespace.
2. Create beautiful typography hierarchies.
3. Use large editorial headings.
4. Introduce subtle gradient backgrounds.
5. Use rounded cards with refined shadows.
6. Add smooth hover interactions.
7. Include animated diagrams.
8. Use scroll-triggered animations sparingly.
9. Create beautiful visual representations of technical concepts.
10. Make navigation intuitive.
11. Ensure excellent mobile responsiveness.
12. Maintain consistent spacing and component design.

Avoid excessive glassmorphism, unnecessary animations, visual clutter, and generic AI-generated website aesthetics.

The website must feel intentionally designed.

# 3. Homepage Experience

Create a compelling landing page.

### Hero Section

Headline:

"Your Digital Identity. Your First Line of Defense."

Supporting text:

"Discover the science behind passwords, authentication attacks, cryptographic protection, and the technologies securing billions of digital identities."

Primary CTA:

Explore Authentication

Secondary CTA:

Enter the Security Lab

The hero should feature an original animated illustration showing:

- A digital identity represented by a central profile.
- Password characters transforming into encrypted representations.
- Authentication factors surrounding the identity.
- A protective security perimeter.
- Subtle animated connections between the elements.

### Homepage Sections

1. What is Authentication?
2. Why Password Security Matters.
3. Anatomy of a Password Attack.
4. Understanding Multifactor Authentication.
5. How Modern Authentication Works.
6. Explore Interactive Security Labs.
7. Learn About Passwordless Authentication.
8. Start Your Learning Journey.

Include a visual learning roadmap showing progression from beginner to advanced.

# 4. Complete Learning Curriculum

The educational content must be comprehensive.

Every topic should contain:

- A clear conceptual explanation.
- Why the concept exists.
- How it works internally.
- Step-by-step technical explanations.
- Practical examples.
- Visual diagrams.
- Common misconceptions.
- Real-world applications.
- Defensive implications.
- Knowledge checks.

Avoid explanations that merely define terminology.

Teach the underlying mechanisms.

---

# MODULE 1: FOUNDATIONS OF AUTHENTICATION

## Chapter 1: Understanding Digital Identity

Topics:

1. What is digital identity?
2. What is authentication?
3. What is authorization?
4. Difference between identification, authentication, and authorization.
5. Authentication versus access control.
6. What is an authentication factor?
7. What is a credential?
8. What is a digital session?
9. How websites identify users.
10. How authentication systems establish trust.

Explain the relationship between a user, browser, server, credentials, and authentication database.

## Chapter 2: Password Fundamentals

Topics:

1. What is a password?
2. How passwords are created.
3. Password entropy.
4. Password length versus complexity.
5. Character combinations.
6. Predictability and human behavior.
7. Dictionary words and common passwords.
8. Password reuse.
9. Why personal information creates weak passwords.
10. Password managers.
11. Passphrases.
12. Password generation.
13. Password strength estimation.

Include visual password entropy demonstrations using hypothetical examples.

Explain why a longer unpredictable passphrase can be stronger than a short password containing unusual characters.

## Chapter 3: How Password Authentication Works

Explain the complete authentication lifecycle.

Topics:

1. User registration.
2. Password creation.
3. Password transmission.
4. HTTPS and TLS.
5. Server-side password verification.
6. Authentication databases.
7. Session creation.
8. Cookies.
9. Session expiration.
10. Logout.
11. Password reset.
12. Account recovery.

Create an interactive diagram showing:

User → Browser → HTTPS → Authentication Server → Password Verification → Session Creation.

Explain what happens at every stage.

---

# MODULE 2: PASSWORD ATTACKS

This module explores how password-based authentication systems become vulnerable.

All attack explanations must prioritize cybersecurity education, defensive understanding, and controlled demonstrations.

Do not build tools for compromising real accounts, collecting credentials, or targeting third-party services.

## Chapter 4: Brute-Force Attacks

Topics:

1. What is brute force?
2. How password guessing works conceptually.
3. Search spaces.
4. Character combinations.
5. Password entropy and guessing difficulty.
6. The relationship between password length and attack complexity.
7. Online versus offline password guessing.
8. Why rate limiting matters.
9. Account lockout mechanisms.
10. Progressive delays.
11. Monitoring suspicious authentication activity.

Create a visual brute-force complexity simulator.

The simulator should accept a hypothetical password length and character-set size and demonstrate how the theoretical search space changes.

Clearly distinguish theoretical search space from real-world guessing probability.

Never connect the simulator to actual login pages or implement automated account-guessing functionality.

## Chapter 5: Dictionary Attacks

Topics:

1. What is a dictionary attack?
2. Why humans choose predictable passwords.
3. Common password patterns.
4. Dictionary-based guessing versus exhaustive guessing.
5. Password reuse and predictable variations.
6. Why common passwords are dangerous.
7. Defenses against dictionary attacks.

Create a harmless educational demonstration using fictional sample passwords and a predefined local dataset.

## Chapter 6: Password Spraying

Topics:

1. What is password spraying?
2. How it differs from brute force.
3. Why attackers target common passwords.
4. Why multiple accounts can become exposed.
5. Authentication monitoring.
6. Detection patterns.
7. Rate limiting.
8. Risk-based authentication.
9. Defensive response strategies.

Use fictional diagrams to demonstrate the concept without implementing real account-targeting functionality.

## Chapter 7: Credential Stuffing

Topics:

1. What is credential stuffing?
2. How credential leaks happen.
3. Password reuse across websites.
4. Credential databases.
5. Why unrelated websites become connected through reused passwords.
6. Automated login abuse at a conceptual level.
7. Detection mechanisms.
8. Bot detection.
9. MFA as a defensive mechanism.
10. Password managers and unique credentials.

Create an animated visualization showing how a hypothetical password breach at one service can affect another service when users reuse credentials.

Use fictional services and synthetic data.

## Chapter 8: Phishing Attacks

Topics:

1. What is phishing?
2. How phishing manipulates human psychology.
3. Email phishing.
4. Spear phishing.
5. Smishing.
6. Vishing.
7. Fake login pages.
8. Domain impersonation.
9. URL manipulation.
10. Lookalike domains.
11. Social engineering.
12. Credential harvesting as a security threat.
13. Recognizing suspicious authentication requests.
14. Phishing-resistant authentication.

Include fictional phishing examples with annotations explaining suspicious indicators.

Never collect, transmit, or store real credentials.

## Chapter 9: Keylogging

Topics:

1. What is a keylogger?
2. Hardware keylogging.
3. Software keylogging.
4. How keystrokes can become exposed.
5. Malware-based credential theft.
6. Operating-system security.
7. Endpoint protection.
8. Behavioral indicators.
9. Defensive practices.

Explain the concept without creating functional keylogging software.

## Chapter 10: Man-in-the-Middle Attacks

Topics:

1. What is a man-in-the-middle attack?
2. Communication interception.
3. Network trust.
4. HTTP versus HTTPS.
5. TLS fundamentals.
6. Certificate validation.
7. Public Wi-Fi risks.
8. Session interception.
9. Secure communication.
10. Certificate-based trust.

Create a diagram comparing insecure communication with properly encrypted HTTPS communication.

## Chapter 11: Offline Password Cracking

Topics:

1. What is offline password cracking?
2. How password databases become exposed.
3. Password hashes.
4. Hash comparison.
5. Dictionary-based hash guessing.
6. Brute-force hash guessing.
7. Rainbow tables.
8. Salting.
9. Computationally expensive password hashing.
10. Why fast general-purpose hashes are unsuitable for password storage.
11. Defensive password storage.

Use only synthetic hashes and locally generated educational examples.

Explain the differences between MD5, SHA-1, SHA-256, bcrypt, scrypt, and Argon2id.

Emphasize that general-purpose hashes are not appropriate replacements for dedicated password-hashing algorithms.

## Chapter 12: Other Authentication Attacks

Cover:

1. Session hijacking.
2. Session fixation.
3. Replay attacks.
4. Account enumeration.
5. Credential leakage.
6. Password reset abuse.
7. SIM swapping.
8. MFA fatigue attacks.
9. Adversary-in-the-middle phishing.
10. Authentication bypass vulnerabilities.

For every attack, explain:

- The underlying security weakness.
- The conceptual attack scenario.
- What makes it possible.
- How defenders identify it.
- How to mitigate it.

---

# MODULE 3: PASSWORD STORAGE AND CRYPTOGRAPHY

## Chapter 13: Hashing Fundamentals

Topics:

1. What is hashing?
2. Hash functions.
3. Input and output.
4. Deterministic behavior.
5. Fixed-length output.
6. Avalanche effect.
7. One-way properties.
8. Hash collisions.
9. Hashing versus encryption.
10. Why passwords should not be stored in plaintext.

Build an interactive hashing demonstration.

A visitor enters a fictional educational string and sees its corresponding hash using a browser-compatible cryptographic library.

Explain why changing even one character produces a dramatically different hash.

## Chapter 14: Salting and Peppering

Topics:

1. What is a salt?
2. Why salts exist.
3. Random salt generation.
4. Unique salts per password.
5. Salt storage.
6. What is pepper?
7. Salt versus pepper.
8. Rainbow-table resistance.
9. Password database protection.

Build a visual demonstration comparing:

- Unsalted password hashes.
- Uniquely salted password hashes.
- The conceptual role of a pepper.

Use synthetic data.

## Chapter 15: Password Hashing Algorithms

Cover:

1. MD5.
2. SHA-1.
3. SHA-256.
4. PBKDF2.
5. bcrypt.
6. scrypt.
7. Argon2.
8. Argon2id.

Explain:

- How each algorithm is designed.
- Its intended purpose.
- Computational characteristics.
- Memory requirements.
- Security limitations.
- Appropriate modern applications.

Explain why Argon2id is a strong modern choice for password storage.

Include a comparison visualization.

## Chapter 16: Cryptographic Foundations

Topics:

1. Symmetric encryption.
2. Asymmetric encryption.
3. Public keys.
4. Private keys.
5. Digital signatures.
6. Certificates.
7. Key exchange.
8. TLS.
9. HMAC.
10. Cryptographic randomness.

Explain which of these mechanisms are involved in authentication and which solve different security problems.

---

# MODULE 4: MULTIFACTOR AUTHENTICATION

This is one of the most important sections of the entire platform.

## Chapter 17: Understanding MFA

Topics:

1. What is multifactor authentication?
2. Why passwords alone are insufficient.
3. The principle of multiple independent factors.
4. Authentication versus verification.
5. The three classical authentication factors.

Explain:

**Something you know**
- Passwords.
- PINs.
- Passphrases.

**Something you have**
- Smartphones.
- Hardware security keys.
- Authenticator devices.
- Smart cards.

**Something you are**
- Fingerprints.
- Facial recognition.
- Iris recognition.
- Other biometric characteristics.

Explain why two passwords do not constitute two different authentication factors.

## Chapter 18: Two-Factor Authentication

Topics:

1. What is 2FA?
2. Difference between 2FA and MFA.
3. Password plus OTP.
4. Password plus hardware key.
5. Password plus biometric verification.
6. Authentication flow.
7. Benefits and limitations.
8. Recovery mechanisms.

Create an animated login demonstration.

The visitor should see:

Step 1: Enter a fictional password.

Step 2: Complete a second authentication factor.

Step 3: Receive successful authentication.

All credentials must be fictional and locally simulated.

## Chapter 19: One-Time Passwords

Topics:

1. What is an OTP?
2. Why OTPs are temporary.
3. Time-based OTP.
4. HMAC-based OTP.
5. HOTP.
6. TOTP.
7. Shared secrets.
8. Time synchronization.
9. Time windows.
10. Replay prevention.
11. OTP limitations.

Explain the mathematical foundation of TOTP.

Create an educational OTP simulator using synthetic secrets and browser-side computation.

Allow visitors to observe a demonstration code changing with time.

Clearly explain that the simulator is educational and not connected to a real authentication service.

## Chapter 20: Authenticator Applications

Topics:

1. What are authenticator applications?
2. Shared-secret provisioning.
3. QR-code provisioning.
4. TOTP generation.
5. Device synchronization.
6. Backup and recovery.
7. Device migration.
8. Security considerations.
9. Common mistakes.

Create a fictional authenticator interface demonstrating how multiple accounts can have separate rotating OTP codes.

Do not use real account secrets.

## Chapter 21: Hardware Security Keys

Topics:

1. What is a hardware security key?
2. USB security keys.
3. NFC security keys.
4. FIDO2.
5. WebAuthn.
6. CTAP.
7. Challenge-response authentication.
8. Public-key cryptography.
9. Device registration.
10. Origin binding.
11. Phishing resistance.

Explain why hardware-backed authentication can offer stronger phishing resistance than manually entered OTPs.

## Chapter 22: Biometric Authentication

Topics:

1. What is biometric authentication?
2. Fingerprint recognition.
3. Facial recognition.
4. Iris recognition.
5. Biometric templates.
6. Liveness detection.
7. False acceptance rate.
8. False rejection rate.
9. Privacy implications.
10. Biometric limitations.
11. Secure biometric storage.

Explain why biometric information cannot be treated exactly like a conventional password.

## Chapter 23: MFA Attacks and Limitations

Topics:

1. SIM swapping.
2. OTP interception.
3. Phishing of OTPs.
4. MFA fatigue.
5. Push-notification abuse.
6. Session theft after MFA.
7. Recovery-code compromise.
8. Weak account recovery.
9. Adversary-in-the-middle attacks.
10. Why MFA does not eliminate every authentication risk.

For each topic, explain realistic defensive strategies.

---

# MODULE 5: MODERN AUTHENTICATION

## Chapter 24: Passwordless Authentication

Topics:

1. What is passwordless authentication?
2. Why organizations are moving away from passwords.
3. Public-key authentication.
4. Device-bound credentials.
5. Cryptographic challenges.
6. Passkeys.
7. User verification.
8. Device authentication.
9. Account recovery.
10. Advantages and limitations.

## Chapter 25: FIDO2 and WebAuthn

Topics:

1. FIDO Alliance.
2. FIDO2 architecture.
3. WebAuthn.
4. CTAP.
5. Authenticators.
6. Relying parties.
7. Credential creation.
8. Authentication challenges.
9. Public-key credential storage.
10. Signature verification.
11. Origin binding.
12. Attestation.
13. User presence.
14. User verification.

Include detailed architecture diagrams.

## Chapter 26: Passkeys

Topics:

1. What is a passkey?
2. How passkeys work.
3. Public-private key pairs.
4. Credential registration.
5. Authentication challenges.
6. Digital signatures.
7. Synchronization.
8. Device-bound passkeys.
9. Synced passkeys.
10. Cross-device authentication.
11. Passkey recovery.
12. Passkeys versus passwords.
13. Passkeys versus OTP-based MFA.

Build an animated passkey authentication demonstration.

## Chapter 27: Enterprise Authentication

Topics:

1. Single Sign-On.
2. Identity providers.
3. Service providers.
4. SAML.
5. OAuth 2.0.
6. OpenID Connect.
7. Access tokens.
8. Refresh tokens.
9. Identity federation.
10. Zero Trust.
11. Risk-based authentication.
12. Adaptive authentication.

Explain how modern organizations manage authentication across multiple applications.

---

# MODULE 6: DEFENSIVE SECURITY ENGINEERING

## Chapter 28: Building Secure Password Systems

Topics:

1. Password policy design.
2. Password length requirements.
3. Common-password blocklists.
4. Password storage architecture.
5. Argon2id configuration principles.
6. Rate limiting.
7. Progressive delays.
8. Account recovery.
9. Secure password reset.
10. Session management.
11. Logging and monitoring.
12. Breach response.

Introduce the OWASP authentication security recommendations.

## Chapter 29: Secure MFA Implementation

Topics:

1. MFA enrollment.
2. MFA verification.
3. Device registration.
4. TOTP implementation concepts.
5. WebAuthn integration.
6. Recovery codes.
7. Backup authentication methods.
8. Secure device replacement.
9. Authentication event monitoring.
10. MFA policy enforcement.

## Chapter 30: Authentication Security Testing

Teach defensive security assessment.

Topics:

1. Authentication threat modeling.
2. Password policy assessment.
3. Password storage assessment.
4. MFA configuration review.
5. Session security testing.
6. Account recovery testing.
7. Rate-limit verification.
8. Authentication logging.
9. Security test cases.
10. Vulnerability documentation.
11. Remediation.
12. Retesting.

Use only intentionally vulnerable local applications and explicitly authorized environments.

---

# MODULE 7: INTERACTIVE SECURITY LAB

Create a dedicated laboratory section.

It should be visually distinct from the theoretical lessons.

The objective is to convert abstract security concepts into things visitors can see and understand.

## Lab 1: Password Strength Explorer

Features:

- Enter a hypothetical password.
- Display password length.
- Show character categories.
- Estimate theoretical search space.
- Explain entropy.
- Highlight predictable patterns.
- Show why password reuse is dangerous.

Do not transmit or store entered passwords.

Perform all analysis locally in the browser.

Do not label a password as absolutely secure based on a numerical score.

## Lab 2: Hashing Playground

Features:

- Enter an educational sample string.
- Select SHA-256.
- Generate a hash.
- Change one character.
- Observe the new hash.
- Understand the avalanche effect.

## Lab 3: Salt Visualization

Demonstrate:

- Identical inputs.
- Identical unsalted hashes.
- Different random salts.
- Different resulting password hashes.

Use a simplified educational hashing model if necessary, while clearly distinguishing it from production password hashing.

## Lab 4: MFA Simulator

Create a fictional login interface.

Demonstrate:

- Password verification.
- Second-factor verification.
- Successful authentication.
- Failed authentication.
- Recovery-code usage.

No real accounts or external authentication endpoints.

## Lab 5: TOTP Laboratory

Features:

- Generate a synthetic shared secret.
- Demonstrate TOTP generation.
- Show a rotating six-digit code.
- Display the remaining time.
- Explain time-based validation.
- Visualize the role of HMAC.

## Lab 6: Authentication Attack Simulator

Create a defensive simulation demonstrating:

- Repeated failed login attempts.
- Rate limiting.
- Account lockout.
- Password spraying detection.
- Suspicious login monitoring.
- MFA challenges.

All events must be simulated locally with fictional accounts.

Show how defensive mechanisms respond to suspicious activity.

## Lab 7: Phishing Awareness Challenge

Display fictional login-page examples.

Ask visitors to identify:

- Suspicious URLs.
- Lookalike domains.
- Unusual requests.
- Unexpected urgency.
- Incorrect domain names.
- Suspicious authentication prompts.

Provide explanations after each answer.

Never collect credentials.

---

# 5. Learning Experience

Every module must follow a consistent educational structure.

### A. Understand

Introduce the concept using a simple explanation.

### B. Visualize

Show the mechanism through illustrations or animations.

### C. Explore

Provide an interactive demonstration.

### D. Technical Deep Dive

Explain the underlying technical architecture.

### E. Real-World Context

Explain where the technology is used.

### F. Security Perspective

Discuss vulnerabilities and defensive mechanisms.

### G. Test Your Understanding

Include five to ten assessment questions.

### H. Mastery Check

Provide a short scenario requiring the visitor to apply what they learned.

Include explanations for incorrect answers.

---

# 6. Progress Tracking

Create a learning dashboard.

Features:

- Overall learning progress.
- Completed chapters.
- Module completion percentages.
- Quiz scores.
- Achievement badges.
- Recently visited lessons.
- Learning streak.
- Bookmarked topics.

Use browser localStorage for progress persistence.

No account registration should be required for the initial version.

---

# 7. Visual Components

Create reusable components throughout the platform.

Required components:

1. Beautiful chapter cards.
2. Interactive concept cards.
3. Animated authentication diagrams.
4. Password complexity visualizer.
5. Cryptographic process illustrations.
6. Timeline components.
7. Comparison sections.
8. Knowledge-check cards.
9. Progress indicators.
10. Expandable technical explanations.
11. Glossary cards.
12. Learning roadmap.
13. Interactive lab panels.
14. Achievement badges.

Use diagrams to communicate technical mechanisms rather than filling every page with text.

---

# 8. Glossary

Create an alphabetical glossary covering all important terminology.

Include:

- Authentication.
- Authorization.
- Credential.
- Password entropy.
- Hash function.
- Salt.
- Pepper.
- Brute force.
- Dictionary attack.
- Credential stuffing.
- Password spraying.
- Phishing.
- Keylogger.
- Session hijacking.
- Replay attack.
- TLS.
- HMAC.
- OTP.
- HOTP.
- TOTP.
- MFA.
- 2FA.
- FIDO2.
- WebAuthn.
- CTAP.
- Passkey.
- OAuth.
- OpenID Connect.
- SAML.
- SSO.
- Zero Trust.
- Argon2id.
- bcrypt.
- PBKDF2.

Each glossary entry must include:

1. Definition.
2. Why it matters.
3. A simple example.
4. Related concepts.

Include search and filtering functionality.

---

# 9. Technology Stack

Use a modern frontend stack.

Preferred technologies:

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- Framer Motion.
- Lucide React.
- Recharts where charts are genuinely useful.
- Web Crypto API for supported browser-side cryptographic demonstrations.

Use lightweight libraries whenever possible.

Avoid unnecessary dependencies.

Use semantic HTML and accessible components.

The project should work locally without requiring a backend for its initial version.

# 10. Suggested Project Structure

Organize the project cleanly.

```text
authority/
│
├── public/
│   ├── images/
│   ├── illustrations/
│   └── icons/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── ChapterCard.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── ConceptCard.tsx
│   │   ├── Diagram.tsx
│   │   └── QuizCard.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Curriculum.tsx
│   │   ├── PasswordAttacks.tsx
│   │   ├── PasswordStorage.tsx
│   │   ├── MFA.tsx
│   │   ├── ModernAuthentication.tsx
│   │   ├── SecurityEngineering.tsx
│   │   ├── Labs.tsx
│   │   ├── Glossary.tsx
│   │   └── Dashboard.tsx
│   │
│   ├── modules/
│   │   ├── fundamentals/
│   │   ├── password-attacks/
│   │   ├── cryptography/
│   │   ├── mfa/
│   │   ├── modern-auth/
│   │   └── defensive-security/
│   │
│   ├── labs/
│   │   ├── PasswordStrengthLab.tsx
│   │   ├── HashingLab.tsx
│   │   ├── SaltLab.tsx
│   │   ├── MFALab.tsx
│   │   ├── TOTPLab.tsx
│   │   ├── AttackSimulationLab.tsx
│   │   └── PhishingLab.tsx
│   │
│   ├── data/
│   │   ├── curriculum.ts
│   │   ├── glossary.ts
│   │   └── quizzes.ts
│   │
│   ├── hooks/
│   ├── utils/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
│
├── README.md
├── package.json
└── tsconfig.json
```

Adjust the structure when necessary, but preserve modularity.

---

# 11. Content Quality Requirements

This is extremely important.

Do not generate shallow placeholder explanations.

Every chapter must contain genuinely useful educational content.

For technical concepts:

- Explain the underlying mechanism.
- Define unfamiliar terminology.
- Use realistic but fictional examples.
- Include relevant mathematical foundations.
- Explain practical security implications.
- Distinguish theoretical concepts from real implementations.

For example, when explaining TOTP, do not simply say that it generates a temporary six-digit code.

Explain:

- Shared-secret provisioning.
- Time counters.
- Time-step intervals.
- HMAC.
- Truncation.
- Modulo operations.
- Verification windows.

Likewise, when explaining Argon2id, explain memory hardness and why it makes large-scale password guessing more expensive.

Where appropriate, cite established technical specifications and reputable security documentation.

Recommended references:

- OWASP Authentication Cheat Sheet.
- OWASP Password Storage Cheat Sheet.
- NIST Digital Identity Guidelines.
- RFC 4226 — HOTP.
- RFC 6238 — TOTP.
- RFC 9106 — Argon2.
- FIDO Alliance specifications.
- W3C Web Authentication specification.
- MDN Web Crypto API documentation.

Do not invent technical standards or misrepresent cryptographic mechanisms.

---

# 12. Cybersecurity Safety Principles

This project is intended for legitimate cybersecurity education.

All practical demonstrations must operate on fictional data or isolated local environments.

Never implement:

- Real-world credential harvesting.
- Credential stuffing against external services.
- Automated password guessing against real accounts.
- Functional keyloggers.
- Phishing kits.
- Unauthorized account access.
- Credential exfiltration.
- Unauthorized session hijacking.

When discussing attacks, emphasize:

1. How the vulnerability works conceptually.
2. Why the vulnerability exists.
3. What defenders should monitor.
4. How organizations can prevent it.
5. How security professionals can test authorized systems safely.

The objective is to create knowledgeable security engineers, not tools for compromising other people's accounts.

---

# 13. Development Instructions for OpenCode

Follow these instructions carefully.

### Phase 1: Foundation

1. Inspect the existing repository.
2. Initialize the React + TypeScript + Vite application if necessary.
3. Configure Tailwind CSS.
4. Install appropriate dependencies.
5. Create the folder architecture.
6. Establish global design tokens.
7. Implement responsive navigation.
8. Create the homepage.

### Phase 2: Design System

Establish:

- Typography.
- Color palette.
- Spacing system.
- Card styles.
- Button styles.
- Animation standards.
- Responsive breakpoints.
- Reusable components.

Ensure visual consistency.

### Phase 3: Educational Content

Implement the curriculum module by module.

Do not sacrifice educational quality to finish quickly.

### Phase 4: Interactive Laboratories

Build the seven interactive laboratories.

Ensure all simulations function correctly and are safe.

### Phase 5: Learning Dashboard

Implement progress tracking, quizzes, bookmarks, and achievements.

### Phase 6: Refinement

Perform:

- Responsive testing.
- Accessibility checks.
- Performance optimization.
- Animation refinement.
- Content verification.
- Browser compatibility checks.

Fix all runtime errors.

Ensure every navigation link works.

Do not leave unfinished buttons or nonfunctional interactive components.

---

# 14. Final Quality Standard

The finished website should feel like a professionally developed cybersecurity education product.

A visitor should be able to:

- Understand how password authentication works.
- Recognize different password attacks.
- Understand how password databases are protected.
- Explain hashing, salting, and Argon2id.
- Understand the mathematics behind OTP generation.
- Distinguish 2FA from MFA.
- Explain how hardware security keys work.
- Understand FIDO2 and WebAuthn.
- Explain how passkeys use public-key cryptography.
- Understand how enterprises manage digital identities.
- Recognize common authentication vulnerabilities.
- Understand how to design more secure authentication systems.

The website must combine technical depth, visual storytelling, interactive learning, and excellent user experience.

**Do not build a generic documentation template. Build an educational experience that makes authentication security fascinating.**

---

# 15. The Ultimate Vision

AUTHORITY should answer one fundamental question:

**How do we establish trust in a digital world where we cannot physically see the person behind the screen?**

From the first password character to sophisticated public-key authentication, explain the engineering, mathematics, vulnerabilities, and defensive technologies that make digital identity possible.

Make the complex understandable.

Make the invisible visible.

Make cybersecurity fascinating.
