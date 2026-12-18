import { CaseStudyPage } from "@/components/sites/ericbarlaan/CaseStudyPage";
import { caseMetadata } from "@/lib/caseMetadata";
import { requireCaseStudy } from "@/lib/portfolio";

const study = requireCaseStudy("memory-plugin");

export const metadata = caseMetadata(study);

export default function MemoryPluginPage() {
  return <CaseStudyPage study={study} />;
}
