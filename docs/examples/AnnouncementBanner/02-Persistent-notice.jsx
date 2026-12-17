import React from "react";
import { AnnouncementBanner } from "../../../src/index.tsx";

export default function Example() {
  return (
    <AnnouncementBanner
      dismissible={false}
      action={{ label: "View details", href: "#Alert" }}
    >
      Transfers may take longer during network maintenance.
    </AnnouncementBanner>
  );
}
