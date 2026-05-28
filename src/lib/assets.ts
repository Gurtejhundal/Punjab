const home = {
  heroBg: "/home_hero_bg_transformer_night.png",
  bootNoise: "/home_boot_noise_overlay.png",
  scanline: "/home_scanline_overlay.png",
  radialGlow: "/home_radial_glow.png",
  commandPanelReference: "/home_command_panel_reference.png",
  statusElectricity: "/home_status_card_electricity_reference.png",
  statusAutomation: "/home_status_card_automation_reference.png",
  statusArchive: "/home_status_card_archive_reference.png",

  // Not present in the audited public folder.
  poleCutout: null,
  wireCutout: null,
  cyberPunjabBg: "/home_hero_bg_transformer_night.png",
  pipelineBg: "/home_command_panel_reference.png",
  ctaGrid: "/home_radial_glow.png",
} as const;

export const assets = {
  home: {
    ...home,
    identityPortrait: home.statusArchive,
    identityModuleWall: home.commandPanelReference,
    projectHospital: home.statusElectricity,
    projectBir: home.statusAutomation,
    projectIrrigation: home.statusArchive,
    projectTransport: home.commandPanelReference,
    transformerCutout: null,
    tubewellCutout: null,
    wheatForeground: null,
  },
  projects: {
    archiveBg: home.commandPanelReference,
    hospitalCover: home.statusElectricity,
    birCover: home.statusAutomation,
    irrigationCover: home.statusArchive,
    transportCover: home.commandPanelReference,
    portfolioCover: home.commandPanelReference,
    businessCover: home.statusArchive,
  },
  caseStudy: {
    headerBg: home.commandPanelReference,
    problemLogBg: home.statusElectricity,
    systemDiagramBg: home.commandPanelReference,
    interfaceStageBg: home.statusArchive,
    codeBlurBg: home.statusAutomation,
  },
  about: {
    heroPortrait: home.statusArchive,
    industrialBg: home.heroBg,
    builderWorkspace: home.commandPanelReference,
    philosophyBg: home.statusAutomation,
    timelineBg: home.commandPanelReference,
  },
  contact: {
    commandRoom: home.heroBg,
    terminalReference: home.commandPanelReference,
    successPanel: home.statusElectricity,
  },
  textures: {
    scratchedMetal: home.bootNoise,
    dustParticles: home.bootNoise,
    oldWallPunjab: home.heroBg,
    electricGridMap: home.commandPanelReference,
    gurmukhiPattern: home.scanline,
    oscilloscopeGlow: home.radialGlow,
  },
  loops: {},
} as const;
