"use client";

import * as React from "react";
import {
  PlasmicContact,
  DefaultContactProps
} from "../../components/plasmic/fiat_novum/PlasmicContact"; // plasmic-import: -AwhUWgOeO_t/render

export function ClientContact(props: DefaultContactProps) {
  return <PlasmicContact {...props} />;
}
