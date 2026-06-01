import PortfolioSummary from "../components/widgets/PortfolioSummary";
import NavChart from "../components/widgets/NavChart";
import SectorAllocation from "../components/widgets/SectorAllocation";
import TopHoldings from "../components/widgets/TopHoldings";
import RiskMetrics from "../components/widgets/RiskMetrics";
import DrawdownChart from "../components/widgets/DrawdownChart";
import CorrelationMatrix from "../components/widgets/CorrelationMatrix";
import MarketAlerts from "../components/widgets/MarketAlerts";
import PerformanceAttribution from "../components/widgets/PerformanceAttribution";
import VaRGauge from "../components/widgets/VaRGauge";
import BenchmarkComparison from "../components/widgets/BenchmarkComparison";

export const widgetRegistry = {
  portfolioSummary: PortfolioSummary,
  navChart: NavChart,
  sectorAllocation: SectorAllocation,
  topHoldings: TopHoldings,
  riskMetrics: RiskMetrics,
  drawdownChart: DrawdownChart,
  correlationMatrix: CorrelationMatrix,
  marketAlerts: MarketAlerts,
  performanceAttribution: PerformanceAttribution,
  varGauge: VaRGauge,
  benchmarkComparison: BenchmarkComparison,
};