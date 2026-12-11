import React from "react"
import {
  StudioLeftWordCounter,
  type StudioLeftWordCounterProps,
} from "../../studio-ui/primitives/StudioControls"
import { CONFIRMED_SPECIMEN_REGISTRY } from "./confirmedSpecimenRegistry"

export const CONFIRMED_LEFT_WORD_COUNTER_SPECIMENS = CONFIRMED_SPECIMEN_REGISTRY.leftWordCounter

type LeftWordCounterSpecimenProps = Pick<
  StudioLeftWordCounterProps,
  "size" | "value" | "onValueChange" | "ariaLabel" | "disabled"
>

export const ConfirmedLeftWordCounterSpecimen: React.FC<LeftWordCounterSpecimenProps> = (props) => (
  <StudioLeftWordCounter {...props} data-variant={`word-${props.value}`} />
)
