import React from "react"
import {
  StudioCounter,
  type StudioCounterProps,
} from "../../studio-ui/primitives/StudioControls"
import { CONFIRMED_SPECIMEN_REGISTRY } from "./confirmedSpecimenRegistry"

export const CONFIRMED_COUNTER_SPECIMENS = CONFIRMED_SPECIMEN_REGISTRY.counter

type CounterSpecimenProps = Pick<
  StudioCounterProps,
  "layout" | "size" | "value" | "onValueChange" | "min" | "max" | "step" | "ariaLabel" | "disabled"
>

export const ConfirmedCounterSpecimen: React.FC<CounterSpecimenProps> = (props) => (
  <StudioCounter {...props} data-variant={props.layout ?? "double"} />
)
