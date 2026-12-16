import React from "react";
import { Eye, ShieldCheck } from "lucide-react";
import { Badge, Tooltip } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Tooltip label="Your identity stays private.">
        <button type="button" className="cursor-help">
          <Badge
            tone="success"
            className="min-h-8! gap-1.5! rounded-full! px-2.5!"
          >
            <ShieldCheck size={12} aria-hidden="true" />
            Confidential
          </Badge>
        </button>
      </Tooltip>
      <Tooltip label="Anyone can see this data on the network.">
        <button type="button" className="cursor-help">
          <Badge className="min-h-8! gap-1.5! rounded-full! px-2.5!">
            <Eye size={12} aria-hidden="true" />
            Visible
          </Badge>
        </button>
      </Tooltip>
    </div>
  );
}
