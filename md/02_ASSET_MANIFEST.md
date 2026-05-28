# Asset Manifest

Codex must use a central asset map so path changes are easy.

Create:

```txt
/src/lib/assets.ts
```

Use this shape:

```ts
export const assets = {
  home: {
    heroBg: "/assets/home/home_hero_bg_transformer_night.webp",
    poleCutout: "/assets/home/home_hero_pole_cutout.png",
    wireCutout: "/assets/home/home_hero_wire_cutout.png",
    bootNoise: "/assets/home/home_boot_noise_overlay.png",
    scanline: "/assets/home/home_scanline_overlay.png",
    radialGlow: "/assets/home/home_radial_glow.webp",
    commandPanelReference: "/assets/home/home_command_panel_reference.webp",
    statusElectricity: "/assets/home/home_status_card_electricity_reference.webp",
    statusAutomation: "/assets/home/home_status_card_automation_reference.webp",
    statusArchive: "/assets/home/home_status_card_archive_reference.webp",
    identityPortrait: "/assets/home/home_identity_portrait_silhouette.webp",
    projectHospital: "/assets/home/home_project_hospital_mockup.webp",
    projectBir: "/assets/home/home_project_bir_mockup.webp",
    projectIrrigation: "/assets/home/home_project_irrigation_mockup.webp",
    projectTransport: "/assets/home/home_project_transport_mockup.webp",
    pipelineBg: "/assets/home/home_process_pipeline_bg.webp",
    cyberPunjabBg: "/assets/home/home_cyber_punjab_scene_bg.webp",
    transformerCutout: "/assets/home/home_transformer_cutout.png",
    tubewellCutout: "/assets/home/home_tubewell_motor_cutout.png",
    wheatForeground: "/assets/home/home_wheat_grass_foreground.png",
    ctaGrid: "/assets/home/home_cta_bg_grid.webp",
  },
  projects: {
    archiveBg: "/assets/projects/projects_archive_bg.webp",
    hospitalCover: "/assets/projects/projects_hospital_cover.webp",
    birCover: "/assets/projects/projects_bir_cover.webp",
    irrigationCover: "/assets/projects/projects_irrigation_cover.webp",
    transportCover: "/assets/projects/projects_transport_cover.webp",
    portfolioCover: "/assets/projects/projects_portfolio_cover.webp",
    businessCover: "/assets/projects/projects_business_cover.webp",
  },
  caseStudy: {
    headerBg: "/assets/case-study/case_header_bg.webp",
    problemLogBg: "/assets/case-study/case_problem_log_bg.webp",
    systemDiagramBg: "/assets/case-study/case_system_diagram_bg.webp",
    interfaceStageBg: "/assets/case-study/case_interface_stage_bg.webp",
    codeBlurBg: "/assets/case-study/case_code_blur_bg.webp",
  },
  about: {
    heroPortrait: "/assets/about/about_hero_portrait.webp",
    industrialBg: "/assets/about/about_hero_bg_industrial.webp",
    builderWorkspace: "/assets/about/about_builder_workspace.webp",
    philosophyBg: "/assets/about/about_philosophy_bg.webp",
    timelineBg: "/assets/about/about_timeline_bg.webp",
  },
  contact: {
    commandRoom: "/assets/contact/contact_bg_command_room.webp",
    terminalReference: "/assets/contact/contact_terminal_reference.webp",
    successPanel: "/assets/contact/contact_success_panel_reference.webp",
  },
  textures: {
    scratchedMetal: "/assets/textures/texture_scratched_black_metal.webp",
    dustParticles: "/assets/textures/texture_dust_particles.png",
    oldWallPunjab: "/assets/textures/texture_old_wall_punjab.webp",
    electricGridMap: "/assets/textures/texture_electric_grid_map.webp",
    gurmukhiPattern: "/assets/textures/texture_gurmukhi_glyph_pattern.png",
    oscilloscopeGlow: "/assets/textures/texture_oscilloscope_glow.webp",
  },
  loops: {
    electricSmoke: "/assets/loops/loop_electric_smoke.webm",
    dataStream: "/assets/loops/loop_data_stream.webm",
    electricPulse: "/assets/loops/loop_electric_pulse.webm",
  },
};
```

## Assets already generated in conversation

The following images were generated first and should be used/renamed accordingly:

### 1. Hero transformer background
Expected filename:

```txt
home_hero_bg_transformer_night.webp
```

Use:
- homepage hero background
- slow scale/parallax
- behind command panel

### 2. Electric pole layer
Expected filename:

```txt
home_hero_pole_cutout.png
```

Use:
- foreground/midground parallax layer
- remove background if needed

### 3. Wire layer
Expected filename:

```txt
home_hero_wire_cutout.png
```

Use:
- wire foreground layer
- overlay SVG electric pulse on top
- remove background if needed

### 4. Noise overlay
Expected filename:

```txt
home_boot_noise_overlay.png
```

Use:
- global texture overlay
- boot screen
- low opacity

### 5. Scanline overlay
Expected filename:

```txt
home_scanline_overlay.png
```

Use:
- global CRT/screen layer
- very low opacity

### 6. Radial glow
Expected filename:

```txt
home_radial_glow.webp
```

Use:
- behind command panel
- opacity 0.35–0.55
- blend screen

### 7. Command panel reference
Expected filename:

```txt
home_command_panel_reference.webp
```

Use:
- reference/background visual only
- final command panel should be recreated as real UI where possible

### 8. Status card electricity
Expected filename:

```txt
home_status_card_electricity_reference.webp
```

Use:
- floating card visual/reference

### 9. Status card automation
Expected filename:

```txt
home_status_card_automation_reference.webp
```

Use:
- floating card visual/reference

### 10. Project/solution grid style reference
Expected filename:

```txt
home_status_card_archive_reference.webp
```

Use:
- reference for project archive card styling
- not final text, because generated text may be inaccurate

## Important asset handling

If images in `/public` have different names, either:
1. Rename the files to match this manifest, or
2. Update `/src/lib/assets.ts`.

Do not scatter hardcoded image strings across components.

## Background removal note

Some generated cutout-style images may not have real transparency. For these:

```txt
home_hero_pole_cutout.png
home_hero_wire_cutout.png
home_transformer_cutout.png
home_tubewell_motor_cutout.png
home_wheat_grass_foreground.png
```

Remove backgrounds in Photoshop/Photopea/remove.bg before final use.

## Image use quality rule

AI-generated UI images often contain fake/unreadable text. Use them as:
- background texture
- style reference
- blurred visual
- placeholder mockup

Build actual important UI in React.
