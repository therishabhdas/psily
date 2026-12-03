import { Playfair_Display } from "next/font/google";
import FlowerGarden from "@/components/FlowerGarden";

const playfair = Playfair_Display({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair-display",
});

export default function BirthdayPage() {
  return (
    <main className={`${playfair.variable} relative min-h-screen text-white`}>
      {/* Existing Psily background */}
      <div className="fixed inset-0 -z-10 bg-layer">
        <div className="peacock-overlay" />
      </div>

      <FlowerGarden
        initialText="Happy Birthday"
        settings={{
          palette: "rose-noir",

          animation: {
            mode: "preset",
            preset: "wind",
            loop: true,
            speed: 1,
            showCaret: false,
          },

          input: {
            enabled: false,
          },

          interaction: {
            pointerReaction: false,
            butterflyOnClick: false,
            plantOnDoubleClick: false,
          },
        }}
        style={{
          width: "100%",
          height: "min(72vh, 680px)",
        }}
      />
    </main>
  );
}
