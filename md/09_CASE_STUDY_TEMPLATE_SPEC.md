# Case Study Template Spec

Route:

```txt
/projects/[slug]
```

## Page goal

Each case study should feel like a system log / engineering report.

## Data source

Use project slug from `/src/lib/projects.ts`.

For now, use the same template for all projects. Fill with available data.

## Sections

### 1. CaseStudyHeader

Fields:

```txt
Project:
Status:
Type:
Role:
Stack:
```

Use:

```txt
case_header_bg.webp
```

Motion:
- project mockup mask reveal
- metadata panels slide in
- status chip initializes

### 2. ProblemLog

Format:

```txt
Observed problem:
Who faces it:
Why it matters:
Existing workaround:
Opportunity:
```

Use terminal-like layout.

Background:

```txt
case_problem_log_bg.webp
```

### 3. SystemDesign

Format:

```txt
User flow:
Data flow:
Core modules:
Constraints:
Failure cases:
```

Use:

```txt
case_system_diagram_bg.webp
```

Build nodes/lines with SVG or HTML, not a static diagram only.

Motion:
- nodes activate
- lines draw

### 4. InterfaceScreens

Show:
- desktop mockup
- mobile mockup
- detail card
- flow card

Use:

```txt
case_interface_stage_bg.webp
```

Replace AI mockups with real screenshots later.

### 5. BuildNotes

Format:

```txt
What I built:
What I automated:
What I designed:
What I would improve:
```

Background:

```txt
case_code_blur_bg.webp
```

Use terminal reveal.

### 6. ResultNextVersion

Fields:

```txt
Current result:
User value:
Business value:
Next version:
```

End CTA:

```txt
Discuss a similar build
```

## Case study tone

Avoid overclaiming. If project is a concept, say concept. If prototype, say prototype.

Do not fake metrics.
