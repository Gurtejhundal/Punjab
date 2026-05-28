# Asset Audit and Mapping

## First action
Run:

```bash
find public -type f
```

Identify the generated images.

The generated files may have long names like:

```txt
a_wide_cinematic_night_scene_in_a_rural_industria.png
a_digital_photograph_features_an_isolated_electric.png
a_digital_photograph_captures_an_isolated_set_of_p.png
a_dark_gritty_abstract_texture_overlay_image_fill.png
a_wide_dark_abstract_image_resembling_an_old_crt.png
a_dark_moody_abstract_background_scene_no_people.png
a_wide_cinematic_dark_sci_fi_ui_control_dashbo.png
a_dark_cyberpunk_sci_fi_ui_dashboard_card_scene.png
a_dark_futuristic_ui_dashboard_card_in_a_widescree.png
a_widescreen_cinematic_ui_website_mockup_in_a.png
```

Do not depend on these exact names. Inspect the actual folder.

## Rename/copy into this structure
Preferred structure:

```txt
/public/assets/home/home_hero_bg_transformer_night.png
/public/assets/home/home_hero_pole_cutout.png
/public/assets/home/home_hero_wire_cutout.png
/public/assets/home/home_boot_noise_overlay.png
/public/assets/home/home_scanline_overlay.png
/public/assets/home/home_radial_glow.png
/public/assets/home/home_command_panel_reference.png
/public/assets/home/home_status_card_electricity_reference.png
/public/assets/home/home_status_card_automation_reference.png
/public/assets/home/home_status_card_archive_reference.png
```

## Mandatory asset map
Create:

```ts
export const assets = {
  home: {
    heroBg: "/assets/home/home_hero_bg_transformer_night.png",
    poleCutout: "/assets/home/home_hero_pole_cutout.png",
    wireCutout: "/assets/home/home_hero_wire_cutout.png",
    bootNoise: "/assets/home/home_boot_noise_overlay.png",
    scanline: "/assets/home/home_scanline_overlay.png",
    radialGlow: "/assets/home/home_radial_glow.png",
    commandPanelReference: "/assets/home/home_command_panel_reference.png",
    statusElectricity: "/assets/home/home_status_card_electricity_reference.png",
    statusAutomation: "/assets/home/home_status_card_automation_reference.png",
    statusArchive: "/assets/home/home_status_card_archive_reference.png"
  }
};
```

Adjust extensions to match real files.

## Visual verification
After mapping, the homepage above the fold must visibly show:

```txt
transformer night background
command panel
pole/wire foreground
noise/scanline atmosphere
floating status cards
```
