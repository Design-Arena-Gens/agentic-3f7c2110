import Link from "next/link";

export default function ThankYou() {
  return (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center max-w-md">
        <img src="/logo.svg" alt="Apex Automations" className="mx-auto h-10 w-10" />
        <h1 className="mt-4 text-3xl font-semibold">Thanks?request received</h1>
        <p className="mt-2 text-gray-600">We?ll reach out shortly to schedule your 30?minute discovery call.</p>
        <Link href="/" className="btn btn-primary mt-6 inline-block">Back to home</Link>
      </div>
    </div>
  );
}
