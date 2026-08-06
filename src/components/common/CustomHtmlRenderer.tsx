import React, { useEffect, useRef } from 'react';

interface CustomHtmlRendererProps {
  html: string;
  className?: string;
}

/**
 * Safely renders raw HTML, CSS, and executes embedded JavaScript <script> tags.
 * React's `dangerouslySetInnerHTML` does not execute <script> tags by default,
 * so this component dynamically extracts and runs any script tags present in the HTML payload.
 */
export const CustomHtmlRenderer: React.FC<CustomHtmlRendererProps> = ({
  html,
  className = 'custom-html-wrapper'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Find all <script> tags inside the container
    const scriptElements = Array.from(
      containerRef.current.querySelectorAll('script')
    ) as HTMLScriptElement[];

    scriptElements.forEach((oldScript) => {
      // Create a fresh script tag to trigger browser execution
      const newScript = document.createElement('script');

      // Copy all attributes (src, type, async, defer, etc.)
      Array.from(oldScript.attributes).forEach((attr: Attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });

      // Copy inline JavaScript code
      if (oldScript.innerHTML) {
        newScript.innerHTML = oldScript.innerHTML;
      }

      // Replace old non-executing element with executable script element
      if (oldScript.parentNode) {
        oldScript.parentNode.replaceChild(newScript, oldScript);
      }
    });
  }, [html]);

  return (
    <div
      ref={containerRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
