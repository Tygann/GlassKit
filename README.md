# GlassKit

A framework-independent Liquid Glass component toolkit for the web, inspired by the simplicity of native SwiftUI controls.

> **Development status:** GlassKit is currently being built and tested. The first versioned package, full usage examples, and rendered component gallery are coming next. No installable release is available yet.

## Design principles

- One shared implementation for glass materials, optical effects, shape, spacing, and interaction states.
- Native HTML semantics and keyboard accessibility, with readable light and dark appearances.
- A consistent content area that respects the intrinsic canvas of supplied icons and images.
- System-blue primary controls by default, with optional semantic tints using the same material.
- Framework-independent components, with no need for consumer-specific copies of the glass styling.

## Component roadmap

| Component | Planned variants |
| --- | --- |
| Button | Primary, neutral, icon-only, icon and label, download; loading, disabled, pressed and focus states |
| Menu | Grouped actions, disabled items, keyboard navigation |
| Picker | Grouped choices, selected indicators and compact trigger |
| Header | Shared glass container and flexible control layout |

## Usage model

The consuming site supplies the content, variant, optional tint, and action; GlassKit owns the presentation and accessibility. Example of the intended API:

```js
const button = createButton({
  role: 'primary',
  label: 'Save',
  onPress: saveChanges
});
```

This example illustrates the design direction; installation and API documentation will be finalized with the first tested release.

## Development

GlassKit will use versioned, pinned releases and automated compatibility tests. Component screenshots and a reproducible light/dark gallery will be generated from synthetic fixtures, rather than individual application screenshots. Upstream components and assets will retain their respective license notices.
