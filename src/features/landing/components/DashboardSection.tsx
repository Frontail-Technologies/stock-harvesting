import {
  PlatformBacktestVisual,
  PlatformHarvestTableVisual,
  PlatformWeeklyChangesVisual,
  PlatformWidgetsVisual,
} from "@/features/marketing-visuals";
import { Reveal } from "./Reveal";

export function DashboardSection() {
  return (
    <section
      id="scanner-method"
      className="landing-section relative"
      aria-labelledby="dashboard-heading"
    >
      <div className="absolute inset-0 landing-container" aria-hidden="true">
        <div className="landing-frame-line landing-frame-line-left" />
        <div className="landing-frame-line landing-frame-line-right" />
      </div>

      <div className="landing-container relative">
        <div className="max-w-2xl">
          <Reveal>
            <p className="landing-eyebrow">01 / The dashboard</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="dashboard-heading"
              className="landing-section-heading mt-4 text-balance"
            >
              See where the strength is,{" "}
              <span className="landing-gradient-text">
                then the stocks that qualified.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="landing-section-subheading mt-4">
              Pick a segment and the dashboard ranks its indices, sectors,
              industries and stocks by 55-day change. Below it, the Harvest
              Results list every stock that qualified in the latest completed
              week, what came in and went out since last week, and the backtest
              of how many qualified in every past week.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-12 flex flex-col gap-4">
          <PlatformWidgetsVisual />
          <PlatformHarvestTableVisual />
          <PlatformWeeklyChangesVisual />
          <PlatformBacktestVisual />
        </Reveal>
      </div>
    </section>
  );
}
