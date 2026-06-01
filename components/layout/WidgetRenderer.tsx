"use client";

import { widgetRegistry } from "../../lib/widgetRegistry";

interface WidgetRendererProps {
  widgetName: keyof typeof widgetRegistry;
}

export default function WidgetRenderer({
  widgetName,
}: WidgetRendererProps) {
  const Widget = widgetRegistry[widgetName];

  return <Widget />;
}