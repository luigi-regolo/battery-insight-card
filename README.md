# Battery Insight Card

[![Marketplace](https://img.shields.io/badge/Marketplace-41BDF5?style=flat-square)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=luigi-regolo&repository=battery-insight-card&category=plugin)
[![Release](https://img.shields.io/github/v/release/luigi-regolo/battery-insight-card?label=Release&style=flat-square)](https://github.com/luigi-regolo/battery-insight-card/releases/latest)
[![License: GPL-3.0-only](https://img.shields.io/badge/license-GPL--3.0--only-blue?style=flat-square)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/luigi-regolo/battery-insight-card?style=flat-square)](https://github.com/luigi-regolo/battery-insight-card/stargazers)

## Overview

**Battery Insight Card** is a custom Home Assistant card that shows, at a glance, which battery will run out first.

A ring displays the lowest battery in your home. Below it, one dot per battery, a count of healthy, low, critical, and unavailable batteries, and the next battery to run low. Batteries are grouped into sections that you choose, such as motion sensors, doors and windows, or radiators.

The card follows your Home Assistant theme, light or dark, and uses the battery entities already in your installation. It does not require a dedicated account, paid API, or subscription.

## Preview

| Light | Dark |
| --- | --- |
| ![Battery Insight Card in Light mode](assets/battery-insight-card-light.png) | ![Battery Insight Card in Dark mode](assets/battery-insight-card-dark.png) |

![Battery Insight Card visual editor](assets/battery-insight-card-editor.png)

*Previews use fictional demo data.*

## Features

- **Lowest battery:** The ring shows the battery with the lowest percentage, its name, and a color for its level.
- **Next to run low:** The second-lowest battery is shown below the summary.
- **Overview dots:** One dot per battery. Healthy batteries stay faint, so low and critical ones stand out.
- **Status filters:** Tap Healthy, Low, Critical, or N/A to list only those batteries, inside the card.
- **Sections:** Eight predefined sections (Personal Devices, Motion Sensors, Doors and Windows, Other Sensors, Doorbell Camera, Locks, Alarm, Radiators) plus your own. Tap a section icon to see only its batteries.
- **Excluded sections:** Leave sections such as phones and tablets out of the ring and "Next to run low". They stay in the dots and in the lists.
- **Alerts:** Low battery at 25% and critical battery at 10% by default, with configurable thresholds.
- **Find unassigned batteries:** The editor lists battery sensors that are not in any section yet, so you can add them in one tap.
- **Theme colors:** Uses your Home Assistant theme colors in light and dark mode. No separate theme is required.
- **Languages:** English, Italian, German, Spanish, French, Dutch, Polish, and Portuguese (Brazil). The language follows your Home Assistant profile; other languages fall back to English.
- **Read-only monitoring:** Displays battery information without sending commands to devices.

Unavailable or unknown battery states are kept separate from healthy ones. A battery `binary_sensor` reports low or normal status without an invented percentage.

## Installation

### Marketplace (Recommended)

Install Battery Insight Card directly from the default Marketplace catalog in Home Assistant 2026.11 or newer.

[![Open Battery Insight Card in the Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=luigi-regolo&repository=battery-insight-card&category=plugin)

1. Go to **Settings** > **Marketplace**.
2. The first time, accept the notice about community content.
3. Use **Search** to find **Battery Insight Card**.
4. Open the repository page and select **Install**.
5. Check the version in the dialog and select **Install** again to confirm.
6. Reload your browser to load the new resource.
7. Add **Battery Insight Card** to your dashboard and configure it using the visual editor.

### Manual installation

1. Download `dist/battery-insight-card.js` from this repository.
2. Copy the JavaScript file into the `www` directory of your Home Assistant configuration.
3. Open Home Assistant's dashboard resource management.
4. Add `/local/battery-insight-card.js` as a **JavaScript module**.
5. Reload the dashboard and add the custom card.

## Configuration / Usage

### Visual editor

Open a dashboard in edit mode, add **Battery Insight Card**, and use the three tabs of the editor:

- **General:** Title, sections excluded from the ring, and switches for "Next to run low", hiding empty sections, and showing unavailable batteries.
- **Sections:** For each section, choose whether to show it, its name, its icon, and its battery sensors. Reorder sections with the arrows, add your own sections, and use **Find unassigned batteries**.
- **Thresholds:** Low battery and critical battery percentages. The critical threshold must be lower than the low battery threshold.

The sensor picker shows only entities with `device_class: battery`. No YAML is required.

### Using the card

- Tap a **section icon** at the bottom to show only that section. The ring, dots, and counts switch to that section and its battery list opens. Tap the same icon again to return to the overview.
- Tap a **status** (Healthy, Low, Critical, N/A) to list only those batteries. Tap it again to close the list.
- Tap the **list icon** at the bottom left to show all batteries, lowest first.

A section icon shows an orange or red dot when that section has low or critical batteries.

### YAML example

The visual editor is recommended. For reference, a configuration looks like this:

```yaml
type: custom:battery-insight-card
title: Home batteries
low_threshold: 25
critical_threshold: 10
excluded_sections:
  - smartphone
show_next: true
hide_empty: false
show_unavailable: true
sections:
  - id: volumetrici
    icon: mdi:motion-sensor
    entities:
      - sensor.example_motion_sensor_battery
  - id: porte-finestre
    icon: mdi:door
    entities:
      - sensor.example_door_sensor_battery
```

Leave `title` and the `name` of the predefined sections empty to use the translated defaults.

### Upgrading from 1.x

Version 2.0 has a new design. Existing configurations keep working: sections and their sensors are preserved, and options that no longer exist (upper heading, theme selection) are ignored.

## Compatibility / Requirements

Battery Insight Card requires Home Assistant with support for custom JavaScript dashboard cards and compatible battery entities.

Numeric battery data must be provided by a percentage sensor. A `binary_sensor` with `device_class: battery` can report low or normal battery status without a percentage.

No specific minimum Home Assistant version has been independently verified. The card does not depend on an external cloud service or a remote JavaScript library.

## Releases

See [GitHub Releases](https://github.com/luigi-regolo/battery-insight-card/releases) for published versions.

## Copyright & License

Copyright © 2026 luigi-regolo

Original project created and maintained by luigi-regolo.

Licensed under the **GNU General Public License, version 3 only (GPL-3.0-only)**. See [LICENSE](LICENSE) for the complete license terms.
