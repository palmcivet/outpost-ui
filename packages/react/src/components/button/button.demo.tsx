import { Button } from "./index";

/**
 * Demos for `button.<lang>.md`, rendered by the docs app.
 *
 * Lives next to the component so that changing the API changes the demo in the
 * same edit. Keys become `button/<key>` in MDC: `::react-demo{demo="button/variants"}`
 */
export default {
  variants: () => (
    <div className="ed-demo-row">
      <Button>Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
  sizes: () => (
    <div className="ed-demo-row">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Icon">
        +
      </Button>
    </div>
  ),
};
