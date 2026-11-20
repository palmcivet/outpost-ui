import type { ReactNode } from "react";
import buttonDemos from "./components/button/button.demo";
import iconDemos from "./components/icon/icon.demo";
import indicatorDemos from "./components/indicator/indicator.demo";

export type DemoLocale = "zh-cn" | "en";

export interface DemoProps {
  locale?: DemoLocale;
}

export type DemoRenderer = (props: DemoProps) => ReactNode;
export type ComponentDemos = Record<string, DemoRenderer>;

const componentDemos: Record<string, ComponentDemos> = {
  button: buttonDemos,
  icon: iconDemos,
  indicator: indicatorDemos,
};

/**
 * React component demos consumed by the documentation site.
 *
 * Add each component's default `*.demo.tsx` export to `componentDemos`. A demo
 * named `variants` for `button` is available as `button/variants` in MDC.
 */
export const demoRegistry: Record<string, DemoRenderer> = Object.fromEntries(
  Object.entries(componentDemos).flatMap(([component, demos]) =>
    Object.entries(demos).map(([name, render]) => [
      `${component}/${name}`,
      render,
    ]),
  ),
);

export type DemoKey = keyof typeof demoRegistry;
