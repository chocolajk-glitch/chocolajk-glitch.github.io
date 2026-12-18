import { CaseStudyPage } from "@/components/sites/ericbarlaan/CaseStudyPage";
import { caseMetadata } from "@/lib/caseMetadata";
import { requireCaseStudy } from "@/lib/portfolio";

const study = requireCaseStudy("deerflow-agent");

export const metadata = caseMetadata(study);

export default function DeerflowAgentPage() {
  return <CaseStudyPage study={study} />;
}
