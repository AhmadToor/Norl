import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-[14px] font-medium uppercase tracking-[0.24em] text-primary">404</p>
      <h1 className="mt-3 font-heading text-[34px] font-semibold tracking-[-0.05em] sm:text-[44px]">
        Page not found
      </h1>
      <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-muted">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center justify-center rounded-[20px] bg-primary px-5 py-3 text-[16px] font-medium text-white shadow-soft transition-colors hover:bg-primaryHover"
      >
        Back to home
      </Link>
    </div>
  );
}
