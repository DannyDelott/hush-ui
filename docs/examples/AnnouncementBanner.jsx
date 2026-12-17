import React from "react";
import { AnnouncementBanner } from "../../src/index.tsx";

export default function Example() {
  return (
    <AnnouncementBanner action={{ label: "View markets", href: "#Table" }}>
      SOL/USDCx is now available. Trade SOL and provide liquidity.
    </AnnouncementBanner>
  );
}
