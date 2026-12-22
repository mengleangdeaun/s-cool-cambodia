import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-6">
      <div className="max-w-md text-center">
        <h1 className="mt-10 text-3xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-3 text-ink-2">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/">Go to homepage</ButtonLink>
          <ButtonLink href="/products" variant="secondary">View products</ButtonLink>
        </div>
      </div>
    </div>
  );
}
