import { HomeCta } from "@/components/sections/home-cta";
import { HomeCustomServices } from "@/components/sections/home-custom-services";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeProcess } from "@/components/sections/home-process";
import { HomeProducts } from "@/components/sections/home-products";
import { HomeServices } from "@/components/sections/home-services";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeProcess />
      <HomeServices />
      <HomeProducts />
      <HomeCustomServices />
      <HomeCta />
    </>
  );
}
