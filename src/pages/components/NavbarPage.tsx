import { Navbar } from "@/components/navbar";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const NavbarPage = () => {
  const usageCode = `import { Navbar } from "@/components/navbar";

<Navbar
  variant="light"
  size="default"
  animation="fadeIn"
  hoverAnimation="none"
/>
`;

  const variantsCode = `<Navbar variant="light">
  <span>Light Navbar</span>
</Navbar>

<Navbar variant="dark">
  <span>Dark Navbar</span>
</Navbar>

<Navbar variant="primary">
  <span>Primary Navbar</span>
</Navbar>

<Navbar variant="glass">
  <span>Glass Navbar</span>
</Navbar>
`;

  const sizesCode = `<Navbar size="sm">
  <span>Small Navbar</span>
</Navbar>

<Navbar size="default">
  <span>Default Navbar</span>
</Navbar>

<Navbar size="lg">
  <span>Large Navbar</span>
</Navbar>

<Navbar size="xl">
  <span>Extra Large Navbar</span>
</Navbar>
`;


  const hoverAnimationCode = `<Navbar
  variant="dark"
  hoverAnimation="none"
/>

<Navbar
  variant="primary"
  hoverAnimation="bounce"
/>

<Navbar
  variant="glass"
  hoverAnimation="jiggle"
/>
`;

  const customContentCode = `<Navbar
  variant="dark"
  size="lg"
>
  <div className="flex items-center gap-8">
    <h1 className="font-bold text-xl">
      My Website
    </h1>

    <div className="flex gap-5">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </div>
  </div>
</Navbar>
`;

  const propsData = [
    {
      prop: "variant",
      type: '"dark" | "light" | "primary" | "glass"',
      default: '"light"',
      description: "Controls the visual style of the Navbar.",
    },
    {
      prop: "size",
      type: '"default" | "sm" | "lg" | "xl"',
      default: '"default"',
      description: "Controls the height of the Navbar.",
    },
    {
      prop: "asChild",
      type: "boolean",
      default: "false",
      description:
        "When true, renders the Navbar using the Radix Slot component.",
    },
    {
      prop: "animation",
      type: "keyof typeof entranceAnimations",
      default: '"fadeIn"',
      description:
        "Controls the entrance animation applied when the Navbar mounts.",
    },
    {
      prop: "hoverAnimation",
      type: "keyof typeof hoverAnimations",
      default: '"none"',
      description:
        "Controls the GSAP animation triggered when the user hovers over the Navbar.",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional CSS classes applied to the Navbar.",
    },
    {
      prop: "children",
      type: "ReactNode",
      default: "-",
      description: "Content rendered inside the Navbar.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Navbar</h1>

        <p className="text-xl text-gray-600">
          The Navbar component provides a responsive navigation container with
          multiple visual variants, sizes, entrance animations, and hover
          animations.
        </p>
      </div>

      {/* Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>

        <ComponentDemo code={usageCode}>
          <Navbar />
        </ComponentDemo>
      </section>

      {/* Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>

        <p className="text-gray-600">
          Navbar supports four visual variants: light, dark, primary, and
          glass.
        </p>

        <ComponentDemo code={variantsCode}>
          <div className="w-full space-y-6">
            <Navbar variant="light" />

            <Navbar variant="dark" />

            <Navbar variant="primary" />

            <div className="rounded-md bg-slate-900 p-4">
              <Navbar variant="glass" />
            </div>
          </div>
        </ComponentDemo>
      </section>

      {/* Sizes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Sizes</h2>

        <p className="text-gray-600">
          Use different sizes to control the height of the Navbar.
        </p>

        <ComponentDemo code={sizesCode}>
          <div className="w-full space-y-6">
            <Navbar size="sm" />

            <Navbar size="default" />

            <Navbar size="lg" />

            <Navbar size="xl" />
          </div>
        </ComponentDemo>
      </section>

      {/* Hover Animations */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Hover Animations</h2>

        <p className="text-gray-600">
          Hover animations are triggered when the pointer enters the Navbar.
          Move your cursor over the examples below.
        </p>

        <ComponentDemo code={hoverAnimationCode}>
          <div className="w-full space-y-6">
            <Navbar
              variant="dark"
              hoverAnimation="none"
            />

            <Navbar
              variant="primary"
              hoverAnimation="bounce"
            />

            <Navbar
              variant="glass"
              hoverAnimation="jiggle"
            />
          </div>
        </ComponentDemo>
      </section>

      {/* Custom Content */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Custom Content</h2>

        <p className="text-gray-600">
          The Navbar accepts custom HTML content, allowing you to create your
          own navigation structure.
        </p>

        <ComponentDemo code={customContentCode}>
          <Navbar
            variant="dark"
            size="lg"
          >
            <div className="flex items-center gap-8">
              <h1 className="font-bold text-xl">
                My Website
              </h1>

              <div className="flex gap-5">
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
              </div>
            </div>
          </Navbar>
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

export default NavbarPage;