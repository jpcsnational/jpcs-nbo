import Image from 'next/image';
import logo from '../../public/images/jpcs-logo.svg';

/** A placeholder until the design is agreed. See docs/plans/active. */
export default function HomePage() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-6 p-6 text-center">
      <h1>
        <Image
          src={logo}
          alt="Junior Philippine Computer Society"
          className="w-full max-w-xl"
          preload
        />
      </h1>
      <p>The new website is being built.</p>
    </main>
  );
}
