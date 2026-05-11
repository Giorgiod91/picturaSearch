import LandingPage from "@/components/LandingPage";
import MlExplain from "@/components/MlExplain";
import Navbar from "@/components/Navbar";
import Showcase from "@/components/Showcase";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0b121f] ">
      <main className="flex min-h-screen w-full flex-col items-center bg-[url('/lel.jpg')] bg-contain  animate-bgMove ">
        {/* Optional dark overlay for readability */}

        <Navbar />
        <LandingPage />

        <Showcase />
        <MlExplain />
      </main>
    </div>
  );
}
