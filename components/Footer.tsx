import React from "react";
import FlowerGarden from "./FlowerGarden";
import styles from "./FlowerGarden.module.css";
import { Lavishly_Yours } from "next/font/google";

const lavishlyyours = Lavishly_Yours({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lavishly-yours",
});

const Footer = () => {
  return (
    <div
      className={`${lavishlyyours.variable} w-full max-w-none h-5 border-t border-amber-50/20`}
    >
      <FlowerGarden
        className={styles.footerGarden}
        initialText="i love you soooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo much"
        settings={{
          palette: "rose-noir",
          colors: {
            text: "#000000",
          },
          font: {
            family: "var(--font-lavishly-yours), Georgia, serif",
            weight: 400,
          },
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
          layout: {
            fontSize: 16,
            lineHeight: 1.15,
            maxWidthRatio: 0.94,
          },
          growth: {
            maxCharacters: 250,
            stemLength: 0.3,
            leafScale: 0.4,
            flowerScale: 0.3,
            stemWidth: 0.8,
            density: 0.5,
            branchProbability: 0.1,
            bridgeProbability: 0.1,
          },
        }}
        style={{
          width: "100%",
          maxWidth: "none",
        }}
      />
    </div>
  );
};

export default Footer;
