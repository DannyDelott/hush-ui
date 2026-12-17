import React, { useState } from "react";
import { AnnouncementBanner, Button } from "../../../src/index.tsx";

export default function Example() {
  const [visible, setVisible] = useState(true);
  return visible ? (
    <AnnouncementBanner onDismiss={() => setVisible(false)}>
      New fee tiers are available for liquidity providers.
    </AnnouncementBanner>
  ) : (
    <Button onClick={() => setVisible(true)}>Show announcement</Button>
  );
}
