import * as Dialog from "@radix-ui/react-dialog";

const SIZES: Record<string, { width: number; height: number }> = {
  "/figures/fig1-headline.png": { width: 1680, height: 1680 },
  "/figures/fig2-training-step.png": { width: 1920, height: 595 },
  "/figures/fig3-architecture.png": { width: 1920, height: 1152 },
  "/figures/fig4-risky-requests.png": { width: 1680, height: 1680 },
  "/figures/fig5-arc-forgetting.png": { width: 1680, height: 1680 },
  "/figures/fig6-patterns.png": { width: 1843, height: 1920 },
  "/figures/fig7-tokens.png": { width: 1680, height: 1680 },
};

export function Figure({ src, alt }: { src: string; alt: string }) {
  const size = SIZES[src];
  return (
    <figure className="figure-card">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button type="button" className="figure-button" aria-label={`Enlarge figure: ${alt}`}>
            <img src={src} alt={alt} loading="lazy" decoding="async" {...(size ?? {})} />
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="lightbox-overlay" />
          <Dialog.Content className="lightbox" aria-describedby={undefined}>
            <Dialog.Title className="sr-only">{alt}</Dialog.Title>
            <Dialog.Close className="lightbox-close">Close</Dialog.Close>
            <Dialog.Close asChild>
              <img src={src} alt={alt} className="lightbox-image" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      {alt ? <figcaption>{alt}</figcaption> : null}
    </figure>
  );
}
