import { useState } from "react";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Button } from "@/components/Button/Button";
import { Tooltip } from "@/components/Tooltip/Tooltip";

const TooltipPage = () => {
  const [interactiveTooltip, setInteractiveTooltip] = useState(false);

  const usageCode = `import { Button } from "@/components/Button/Button";
import { Tooltip } from "@/components/Tooltip/Tooltip";

<Tooltip
  content="This is a light tooltip"
  variant="light"
  position="top"
  size="md"
>
  <Button variant="primary">
    Light Tooltip
  </Button>
</Tooltip>

<Tooltip
  content="This is a dark tooltip"
  variant="dark"
  position="bottom"
  size="md"
>
  <Button variant="dark">
    Dark Tooltip
  </Button>
</Tooltip>

<Tooltip
  content="This is an outline tooltip"
  variant="outline"
  position="right"
  size="md"
>
  <Button variant="outline">
    Outline Tooltip
  </Button>
</Tooltip>
`;

  const positionCode = `<Tooltip content="Tooltip on top" position="top">
  <Button variant="primary">Top</Button>
</Tooltip>

<Tooltip content="Tooltip on bottom" position="bottom">
  <Button variant="primary">Bottom</Button>
</Tooltip>

<Tooltip content="Tooltip on left" position="left">
  <Button variant="primary">Left</Button>
</Tooltip>

<Tooltip content="Tooltip on right" position="right">
  <Button variant="primary">Right</Button>
</Tooltip>
`;

  const sizeCode = `<Tooltip content="Small tooltip" size="sm">
  <Button variant="outline">Small</Button>
</Tooltip>

<Tooltip content="Medium tooltip" size="md">
  <Button variant="outline">Medium</Button>
</Tooltip>

<Tooltip content="Large tooltip" size="lg">
  <Button variant="outline">Large</Button>
</Tooltip>
`;

  const delayCode = `<Tooltip
  content="This tooltip appears after 500ms"
  delay={500}
>
  <Button variant="primary">
    Delayed Tooltip
  </Button>
</Tooltip>
`;

  const propsData = [
    {
      prop: "content",
      type: "ReactNode",
      default: "-",
      description: "Content displayed inside the tooltip",
    },
    {
      prop: "variant",
      type: '"light" | "dark" | "outline"',
      default: '"light"',
      description: "The visual style variant of the Tooltip",
    },
    {
      prop: "position",
      type: '"top" | "bottom" | "left" | "right"',
      default: '"top"',
      description: "Controls the position of the tooltip relative to its trigger",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Controls the size and text scale of the tooltip",
    },
    {
      prop: "delay",
      type: "number",
      default: "200",
      description: "Delay in milliseconds before the tooltip becomes visible",
    },
    {
      prop: "asChild",
      type: "boolean",
      default: "false",
      description: "Uses the Radix Slot component instead of a div",
    },
    {
      prop: "children",
      type: "ReactNode",
      default: "-",
      description: "Element that triggers the tooltip",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional CSS classes for the tooltip",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Tooltip</h1>

        <p className="text-xl text-gray-600">
          The Tooltip component displays contextual information when users
          hover over or focus on an element.
        </p>
      </div>

      {/* Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>

        <ComponentDemo code={usageCode}>
          <div className="flex flex-wrap items-center gap-4">
            <Tooltip
              content="This is a light tooltip"
              variant="light"
              position="top"
              size="md"
            >
              <Button variant="primary">
                Light Tooltip
              </Button>
            </Tooltip>

            <Tooltip
              content="This is a dark tooltip"
              variant="dark"
              position="bottom"
              size="md"
            >
              <Button variant="dark">
                Dark Tooltip
              </Button>
            </Tooltip>

            <Tooltip
              content="This is an outline tooltip"
              variant="outline"
              position="right"
              size="md"
            >
              <Button variant="outline">
                Outline Tooltip
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      {/* Positions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Positions</h2>

        <p className="text-gray-600">
          Tooltips can be positioned on the top, bottom, left, or right of
          their trigger element.
        </p>

        <ComponentDemo code={positionCode}>
          <div className="flex flex-wrap items-center justify-center gap-6 py-8">
            <Tooltip
              content="Tooltip on top"
              position="top"
              variant="dark"
            >
              <Button variant="primary">Top</Button>
            </Tooltip>

            <Tooltip
              content="Tooltip on bottom"
              position="bottom"
              variant="dark"
            >
              <Button variant="primary">Bottom</Button>
            </Tooltip>

            <Tooltip
              content="Tooltip on left"
              position="left"
              variant="dark"
            >
              <Button variant="primary">Left</Button>
            </Tooltip>

            <Tooltip
              content="Tooltip on right"
              position="right"
              variant="dark"
            >
              <Button variant="primary">Right</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      {/* Sizes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Sizes</h2>

        <p className="text-gray-600">
          Use different sizes depending on the amount of information shown in
          the tooltip.
        </p>

        <ComponentDemo code={sizeCode}>
          <div className="flex flex-wrap items-center gap-4">
            <Tooltip
              content="Small tooltip"
              size="sm"
              variant="dark"
            >
              <Button variant="outline">Small</Button>
            </Tooltip>

            <Tooltip
              content="Medium tooltip"
              size="md"
              variant="dark"
            >
              <Button variant="outline">Medium</Button>
            </Tooltip>

            <Tooltip
              content="Large tooltip"
              size="lg"
              variant="dark"
            >
              <Button variant="outline">Large</Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      {/* Delay */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Custom Delay</h2>

        <p className="text-gray-600">
          The delay prop controls how long the user must hover or focus before
          the tooltip appears.
        </p>

        <ComponentDemo code={delayCode}>
          <Tooltip
            content="This tooltip appears after 500ms"
            delay={500}
            variant="dark"
          >
            <Button variant="primary">
              Delayed Tooltip
            </Button>
          </Tooltip>
        </ComponentDemo>
      </section>

      {/* Custom Content */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Custom Content</h2>

        <p className="text-gray-600">
          Tooltip content accepts React nodes, allowing you to display
          formatted content instead of plain text.
        </p>

        <ComponentDemo
          code={`<Tooltip
  variant="dark"
  content={
    <div>
      <strong>Keyboard Shortcut</strong>
      <p className="text-xs opacity-80">Press Ctrl + S to save</p>
    </div>
  }
>
  <Button variant="outline">
    Hover Me
  </Button>
</Tooltip>`}
        >
          <Tooltip
            variant="dark"
            size="lg"
            content={
              <div>
                <strong>Keyboard Shortcut</strong>
                <p className="text-xs opacity-80">
                  Press Ctrl + S to save
                </p>
              </div>
            }
          >
            <Button variant="outline">
              Hover Me
            </Button>
          </Tooltip>
        </ComponentDemo>
      </section>

      {/* API Reference */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>

        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default TooltipPage;