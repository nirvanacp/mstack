# Design system

Use these prompts in the relevant sections of SPEC.md. Keep only what applies to this applet.

## Theme choices

Record the supported themes, first launch choice, preference scope, switch location and font fallbacks. Link the shared palette in source.

## Primary task and density

What must fit on the first viewport? Give the priority of text, artwork and controls at the narrowest width.

## Type, color and spacing tokens

List text roles, scalable sizes, line heights, foreground and background pairs, spacing, insets and artwork crops by theme.

## Components and states

Link components to the [state and motion tables](feature-spec.md). Include pressed, focused, disabled, pending, interrupted and restored variants.

## Focus, motion and large text

Name the shared [motion presets](../references/design/motion.md), overrides and reduced motion behavior. Where does focus return? Give the render command and synthetic states for the [screen sizes](../references/design/journeys.md#build-the-kit-first).

## Reference screens

Identify each approved frame and flow, synthetic render inputs, comparison dimensions and accepted deviations.

## Direction and boundaries

What should people notice first? Which recurring visual choice supports it? What should stay quiet? Name one tradeoff and link the existing component that embodies it.

## Cases to revisit

Name a synthetic example that stresses the layout, its expected behavior on return and the slowest interaction worth measuring. Keep only durable decisions here. Put run results in the verification report.
