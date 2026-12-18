import { CaseStudyPage } from "@/components/sites/ericbarlaan/CaseStudyPage";
import { caseMetadata } from "@/lib/caseMetadata";
import { requireCaseStudy } from "@/lib/portfolio";

const study = requireCaseStudy("forestry-rag");

export const metadata = caseMetadata(study);

export default function ForestryRagPage() {
  return <CaseStudyPage study={study} />;
}
