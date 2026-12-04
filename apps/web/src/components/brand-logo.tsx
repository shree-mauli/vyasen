import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { useTheme } from "@/providers/theme-provider";

export type BrandLogoVariant =
  "symbol" | "horizontal" | "vertical" | "with-tagline";
export type BrandLogoTheme = "light" | "dark";

const dimensions: Record<BrandLogoVariant, { width: number; height: number }> =
  {
    symbol: { width: 1024, height: 1024 },
    horizontal: { width: 1200, height: 300 },
    vertical: { width: 1000, height: 1000 },
    "with-tagline": { width: 1600, height: 450 },
  };

const defaultAltText: Record<BrandLogoVariant, string> = {
  symbol: "Vyasen symbol",
  horizontal: "Vyasen",
  vertical: "Vyasen",
  "with-tagline": "Vyasen. One Platform. Connected Education.",
};

function getSystemTheme(): BrandLogoTheme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function BrandLogo({
  alt,
  className,
  themeOverride,
  variant = "horizontal",
}: {
  alt?: string;
  className?: string;
  themeOverride?: BrandLogoTheme;
  variant?: BrandLogoVariant;
}) {
  const { preferences } = useTheme();
  const [systemTheme, setSystemTheme] =
    useState<BrandLogoTheme>(getSystemTheme);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = () =>
      setSystemTheme(mediaQuery.matches ? "dark" : "light");

    updateSystemTheme();
    mediaQuery.addEventListener("change", updateSystemTheme);
    return () => mediaQuery.removeEventListener("change", updateSystemTheme);
  }, []);

  const theme =
    themeOverride ??
    (preferences.colorMode === "system" ? systemTheme : preferences.colorMode);
  const size = dimensions[variant];
  const source = `${import.meta.env.BASE_URL}branding/logos/${variant === "with-tagline" ? "tagline" : variant}/vyasen-${theme}-transparent.svg`;

  return (
    <img
      src={source}
      alt={alt ?? defaultAltText[variant]}
      width={size.width}
      height={size.height}
      className={cn("block h-8 w-auto max-w-full object-contain", className)}
    />
  );
}
