import { TableOfContents } from "@ctesibius/meccs-ui";

export const TableOfContentsPage = () => {
  return (
    <div className="flex gap-8 h-[calc(100vh-4rem)] p-6">
      {/* Sticky TOC */}
      <div className="sticky top-6 self-start">
        <TableOfContents
          autoDetect
          variant="circuit"
          className="w-[280px] max-h-[calc(100vh-8rem)]"
          headingSelector="h2, h3, h4"
          enableScrollSpy
          smoothScroll
          title="On this page"
        />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pr-4">
        <div className="space-y-8 max-w-4xl">
          <div>
            <h1 className="text-4xl font-semibold mb-4">Table of Contents Example</h1>
            <p className="text-lg text-muted-foreground">
              This page demonstrates the Table of Contents component with the Clerk-style circuit variant.
              The TOC stays sticky on the left while you scroll through the content.
            </p>
          </div>

          <section id="introduction" className="scroll-mt-4">
            <h2 className="text-3xl font-semibold mb-4">Introduction</h2>
            <p className="text-base text-muted-foreground mb-4">
              The Table of Contents component provides automatic heading detection, scroll spy functionality,
              and multiple visual variants. The circuit variant features a continuous vertical line structure
              with an animated thumb indicator that follows the active section.
            </p>
            <p className="text-base text-muted-foreground">
              As you scroll through this page, notice how the TOC on the left highlights the current section
              and the thumb indicator smoothly follows your progress.
            </p>
          </section>

          <section id="getting-started" className="scroll-mt-4">
            <h2 className="text-3xl font-semibold mb-4">Getting Started</h2>
            <p className="text-base text-muted-foreground mb-4">
              To use the Table of Contents component, simply import it and configure it with your desired
              options. The component supports both manual item configuration and automatic heading detection.
            </p>

            <section id="installation" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Installation</h3>
              <p className="text-base text-muted-foreground mb-4">
                Install the component from the meccs-ui package. The component is already included in the
                design system and ready to use.
              </p>
              <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                <code>import {`{ TableOfContents }`} from '@ctesibius/meccs-ui';</code>
              </div>
            </section>

            <section id="configuration" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Configuration</h3>
              <p className="text-base text-muted-foreground mb-4">
                Configure the component with various props to customize its behavior and appearance.
                You can enable auto-detection, set scroll spy options, and choose from different variants.
              </p>
              <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                <pre>{`<TableOfContents
  autoDetect
  variant="circuit"
  headingSelector="h2, h3, h4"
  enableScrollSpy
  smoothScroll
/>`}</pre>
              </div>
            </section>
          </section>

          <section id="features" className="scroll-mt-4">
            <h2 className="text-3xl font-semibold mb-4">Features</h2>
            <p className="text-base text-muted-foreground mb-4">
              The Table of Contents component comes with a rich set of features designed to enhance
              navigation and user experience.
            </p>

            <section id="auto-detection" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Auto Detection</h3>
              <p className="text-base text-muted-foreground">
                Automatically detect headings from your page content. The component scans the DOM
                for headings matching your selector and builds the TOC structure automatically.
              </p>
            </section>

            <section id="scroll-spy" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Scroll Spy</h3>
              <p className="text-base text-muted-foreground">
                Track the current section as users scroll through the page. The active section is
                automatically highlighted in the TOC, making it easy to see where you are in the document.
              </p>
            </section>

            <section id="variants" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Visual Variants</h3>
              <p className="text-base text-muted-foreground mb-4">
                Choose from multiple visual variants to match your design system:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>
                  <strong className="text-foreground">Default:</strong> Traditional tree structure with indentation
                </li>
                <li>
                  <strong className="text-foreground">Circuit:</strong> Clerk-style with continuous vertical line and animated thumb
                </li>
                <li>
                  <strong className="text-foreground">Progress:</strong> Progress-based navigation with path visualization
                </li>
              </ul>
            </section>
          </section>

          <section id="api-reference" className="scroll-mt-4">
            <h2 className="text-3xl font-semibold mb-4">API Reference</h2>
            <p className="text-base text-muted-foreground mb-4">
              Complete API documentation for the Table of Contents component, including all available
              props and configuration options.
            </p>

            <section id="props" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Props</h3>
              <div className="bg-muted p-4 rounded-lg">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Prop</th>
                      <th className="text-left p-2">Type</th>
                      <th className="text-left p-2">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2 font-mono">autoDetect</td>
                      <td className="p-2">boolean</td>
                      <td className="p-2">Auto-detect headings from the page</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">variant</td>
                      <td className="p-2">"default" | "circuit" | "progress"</td>
                      <td className="p-2">Visual variant of the TOC</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">headingSelector</td>
                      <td className="p-2">string</td>
                      <td className="p-2">CSS selector for headings to detect</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-mono">enableScrollSpy</td>
                      <td className="p-2">boolean</td>
                      <td className="p-2">Enable automatic scroll spy</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-mono">smoothScroll</td>
                      <td className="p-2">boolean</td>
                      <td className="p-2">Enable smooth scrolling</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="examples" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Usage Examples</h3>
              <p className="text-base text-muted-foreground mb-4">
                Here are some common usage patterns for the Table of Contents component.
              </p>

              <section id="basic-usage" className="scroll-mt-4 mt-4">
                <h4 className="text-xl font-medium mb-2">Basic Usage</h4>
                <div className="bg-muted p-4 rounded-lg font-mono text-sm mb-4">
                  <pre>{`<TableOfContents
  autoDetect
  headingSelector="h2, h3"
/>`}</pre>
                </div>
              </section>

              <section id="with-variant" className="scroll-mt-4 mt-4">
                <h4 className="text-xl font-medium mb-2">With Circuit Variant</h4>
                <div className="bg-muted p-4 rounded-lg font-mono text-sm mb-4">
                  <pre>{`<TableOfContents
  autoDetect
  variant="circuit"
  title="On this page"
  enableScrollSpy
/>`}</pre>
                </div>
              </section>

              <section id="manual-items" className="scroll-mt-4 mt-4">
                <h4 className="text-xl font-medium mb-2">Manual Items</h4>
                <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                  <pre>{`<TableOfContents
  items={[
    { id: "intro", label: "Introduction", level: 1 },
    { id: "features", label: "Features", level: 1 },
  ]}
/>`}</pre>
                </div>
              </section>
            </section>
          </section>

          <section id="best-practices" className="scroll-mt-4">
            <h2 className="text-3xl font-semibold mb-4">Best Practices</h2>
            <p className="text-base text-muted-foreground mb-4">
              Follow these best practices to get the most out of the Table of Contents component.
            </p>

            <section id="sticky-positioning" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Sticky Positioning</h3>
              <p className="text-base text-muted-foreground">
                Use sticky positioning to keep the TOC visible while users scroll through long content.
                This improves navigation and helps users understand their position in the document.
              </p>
            </section>

            <section id="heading-structure" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Heading Structure</h3>
              <p className="text-base text-muted-foreground">
                Maintain a proper heading hierarchy (h1, h2, h3, etc.) to ensure the TOC builds correctly.
                Use consistent heading levels and avoid skipping levels.
              </p>
            </section>

            <section id="scroll-offset" className="scroll-mt-4 mt-6">
              <h3 className="text-2xl font-semibold mb-3">Scroll Offset</h3>
              <p className="text-base text-muted-foreground">
                When using fixed headers, set the scrollOffset prop to account for the header height.
                This ensures sections are properly positioned when navigating via the TOC.
              </p>
            </section>
          </section>

          <section id="conclusion" className="scroll-mt-4">
            <h2 className="text-3xl font-semibold mb-4">Conclusion</h2>
            <p className="text-base text-muted-foreground">
              The Table of Contents component is a powerful tool for improving navigation in long-form content.
              With its automatic detection, scroll spy functionality, and multiple visual variants, it provides
              an excellent user experience for navigating through documentation, articles, and other content.
            </p>
            <p className="text-base text-muted-foreground mt-4">
              Experiment with different variants and configurations to find what works best for your use case.
              The circuit variant, inspired by Clerk's design, provides a modern and elegant way to navigate
              through content with its continuous line structure and animated thumb indicator.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

