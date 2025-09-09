import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "LinkAu – Case Study",
  description:
    "Public transport trip planner for Australia — clear UX, quick access to routes, live guidance, and saved favourites.",
};

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

function FeatureRow({ imageSrc, heading, body, imageLeft = true }) {
  return (
    <div
      className={[
        "grid gap-8 md:gap-12",
        "md:grid-cols-2",
        imageLeft ? "" : "md:[&>div:first-child]:order-2",
      ].join(" ")}
    >
      {/* Image */}
      <div className="flex justify-center items-center">
        <Image
          src={imageSrc}
          alt={heading}
          width={300}
          height={600}
          className="w-full max-w-[220px] sm:max-w-[260px] md:max-w-[300px] object-contain rounded-xl border bg-white/60"
        />
      </div>

      {/* Copy */}
      <div className="flex flex-col justify-center">
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-center md:text-left">
          {heading}
        </h3>
        <p className="mt-4 text-lg font-semibold text-zinc-800 whitespace-pre-line text-center md:text-left">
          {body}
        </p>
      </div>
    </div>
  );
}




export default function LinkAuPage() {
  return (
    <main className="min-h-screen text-zinc-900 bg-white">
      <Container className="py-10 sm:py-12">
        {/* Top badge + title */}
        <div className="flex flex-col items-center">
          <div className="h-20 w-20 rounded-md overflow-hidden border bg-lime-400 flex items-center justify-center">
            <Image
              src="/favicon.png"
              alt="LinkAu app icon"
              width={64}
              height={64}
              className="object-contain"
              priority
            />
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">LinkAu</h1>
        </div>

        {/* Intro */}
        <p className="mt-6 mx-auto max-w-3xl text-zinc-800 text-base sm:text-lg font-semibold text-center">
          A travel planning app that guides users step by step throughout the journey.
          A big leap in both functionality and user experience compared to other options.
        </p>

        {/* Features */}
        <section className="mt-12 space-y-16 sm:space-y-20">
          <FeatureRow
            imageSrc="/Frame%201.png"
            heading="Public Transport Made Easy"
            body={`Home and Work in one tap.\nRecent trips are readily available, and the latest news is displayed on the home screen.`}
            imageLeft
          />

          <FeatureRow
            imageSrc="/Frame%202.png"
            heading="From Anywhere To Anywhere"
            body={`Explore a wide range of preferences and get tailored, filtered trip suggestions.\nStart quickly with clear options and sensible defaults.`}
            imageLeft={false}
          />

          <FeatureRow
            imageSrc="/Frame%203.png"
            heading="Step-by-Step Live Guidance"
            body={`Enjoy real-time alerts and clear, easy-to-follow instructions throughout your trip.`}
            imageLeft
          />

          <FeatureRow
            imageSrc="/Frame%204.png"
            heading="Save Your Favourites"
            body={`Bookmark your go-to places and access them with a single tap.`}
            imageLeft={false}
          />
        </section>

        {/* Footer nav */}
        <div className="mt-12 flex justify-between items-center">
          <Link href="/" className="text-sm font-medium text-orange-600 hover:underline">
            ← Back to Home
          </Link>
          <span className="text-xs text-zinc-500">© {new Date().getFullYear()} Nawroj</span>
        </div>
      </Container>
    </main>
  );
}
