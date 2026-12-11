import React from "react"
import {
  StudioWordToggle,
  StudioVerticalWordToggle,
  type StudioWordToggleProps,
  type StudioVerticalWordToggleProps,
} from "../../studio-ui/primitives/StudioControls"
import { CONFIRMED_SPECIMEN_REGISTRY } from "./confirmedSpecimenRegistry"

export const CONFIRMED_TOGGLE_SPECIMENS = CONFIRMED_SPECIMEN_REGISTRY

type WordSpecimenProps = Pick<StudioWordToggleProps, "value" | "onValueChange" | "aria-label"> & {
  size: (typeof CONFIRMED_TOGGLE_SPECIMENS.word.sizes)[number]
  skin: (typeof CONFIRMED_TOGGLE_SPECIMENS.word.skins)[number]["skin"]
  words?: readonly [string, string]
}

export const ConfirmedWordToggleSpecimen: React.FC<WordSpecimenProps> = ({
  size,
  skin,
  words = CONFIRMED_TOGGLE_SPECIMENS.word.representative.words,
  ...props
}) => <StudioWordToggle size={size} skin={skin} words={words} data-variant={skin} {...props} />

type VerticalWordSpecimenProps = Pick<StudioVerticalWordToggleProps, "value" | "onValueChange" | "aria-label"> & {
  size: (typeof CONFIRMED_TOGGLE_SPECIMENS.verticalWord.sizes)[number]
  variant: (typeof CONFIRMED_TOGGLE_SPECIMENS.verticalWord.variants)[number]["variant"]
  words?: readonly [string, string]
}

export const ConfirmedVerticalWordToggleSpecimen: React.FC<VerticalWordSpecimenProps> = ({
  size,
  variant,
  words = CONFIRMED_TOGGLE_SPECIMENS.verticalWord.representative.words,
  ...props
}) => <StudioVerticalWordToggle sizeVariant={size} variant={variant} words={words} data-variant={variant} {...props} />
