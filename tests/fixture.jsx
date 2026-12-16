import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AmountInput,
  AssetButton,
  Badge,
  Button,
  Card,
  IconButton,
  Input,
  SegmentedControl,
  Skeleton,
  Theme,
} from "../src/index";
import "../src/style.css";

function Fixture() {
  const [unit, setUnit] = useState("units");
  const mode = new URLSearchParams(location.search).get("mode");
  return (
    <Theme mode={mode} className="samples">
      <Card className="stack">
        <div className="row">
          <SegmentedControl
            label="Display"
            options={[
              { value: "units", label: "Units" },
              { value: "base", label: "Base units" },
            ]}
            value={unit}
            onChange={setUnit}
          />
          <IconButton aria-label="Add" variant="secondary">
            +
          </IconButton>
        </div>
        <AmountInput
          label="Amount"
          asset={<AssetButton>ABC</AssetButton>}
          defaultValue="12.5"
          hint="Available balance 24 ABC"
        />
        <Button size="xl">Continue</Button>
      </Card>
      <Card className="stack">
        <div className="row">
          <Button size="sm">Save</Button>
          <Button size="md" variant="secondary">
            Edit
          </Button>
          <Button variant="ghost">Cancel</Button>
          <Button disabled>Next</Button>
        </div>
        <Input aria-label="Filter" placeholder="Filter assets" />
        <Input
          aria-label="Address"
          aria-invalid="true"
          defaultValue="Invalid address"
        />
        <div className="row">
          <Badge>New</Badge>
          <Badge tone="success">Sent</Badge>
          <Badge tone="warning">Late</Badge>
          <Badge tone="error">Failed</Badge>
        </div>
        <Skeleton />
      </Card>
    </Theme>
  );
}

createRoot(document.querySelector("main")).render(<Fixture />);
