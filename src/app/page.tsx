import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Crown } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-transparent absolute top-0 left-0 right-0 z-10 text-primary-foreground">
        <Link href="/" className="flex items-center justify-center gap-2">
          <Crown className="h-6 w-6 text-accent" />
          <span className="text-xl font-semibold font-headline">Hotel Raviraj</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Button variant="link" asChild className="text-primary-foreground">
            <Link href="/reservations">
              Rooms & Suites
            </Link>
          </Button>
          <Button asChild className="hidden sm:flex" variant="outline">
            <Link href="/dashboard">
              Staff Dashboard
            </Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="relative w-full h-dvh flex items-center justify-center">
          {heroImage && (
            <Image
              alt={heroImage.description}
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              fill
              priority
              src={heroImage.imageUrl}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
          <div className="relative container px-4 md:px-6 text-center text-primary-foreground">
            <div className="space-y-4">
              <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-6xl xl:text-7xl/none" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}>
                Exquisite Sanctuary, Timeless Elegance
              </h1>
              <p className="max-w-[600px] text-lg md:text-xl mx-auto" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.7)'}}>
                Experience unparalleled luxury and comfort at Hotel Raviraj. Your exquisite getaway awaits in the heart of the city.
              </p>
              <div className="flex flex-col gap-4 min-[400px]:flex-row justify-center pt-4">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
                  <Link href="/reservations">
                    Book Your Stay <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
