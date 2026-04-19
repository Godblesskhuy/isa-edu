import { Hero } from "@/components/marketing/Hero";
import { StatsBar } from "@/components/marketing/StatsBar";
import { CourseGrid } from "@/components/marketing/CourseGrid";
import { LmsSection } from "@/components/marketing/LmsSection";

export const dynamic = "force-dynamic";
import { MentorGrid } from "@/components/marketing/MentorGrid";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <CourseGrid />
      <LmsSection />
      <MentorGrid />
    </>
  );
}
