# Contact Page Spec

Route:

```txt
/contact
```

## Page goal

Make contacting feel like sending a command into Gurtej’s builder system.

## Section 1 — ContactTerminalHero

Headline:

```txt
Open a project request.
```

Subline:

```txt
For serious builds, prototypes, websites, automation systems, and AI product ideas.
```

Terminal copy:

```txt
> new_request --type project
> attach_context --problem "real business or product friction"
> send_to gurtej
```

Asset:

```txt
contact_bg_command_room.webp
```

Motion:
- terminal command types
- cursor blink
- status indicator turns active

## Section 2 — ContactForm

Fields:

```txt
Name
Email
Project type
Budget range
Timeline
Problem description
Links / references
```

Project type options:

```txt
Website
AI assistant
Automation system
Product prototype
Portfolio/brand website
Other
```

Budget range options:

```txt
Under ₹10k
₹10k–₹25k
₹25k–₹50k
₹50k+
Not sure yet
```

Do not make the form too long visually. Group it in a CyberWindow.

## Section 3 — DirectLinks

Cards:

```txt
Email
GitHub
LinkedIn
Instagram / Portfolio
```

Use Lucide icons.

## Section 4 — SuccessState

After form submit, show:

```txt
request_received: true
next_action: review_context
```

Do not use confetti. Use one clean green pulse.
