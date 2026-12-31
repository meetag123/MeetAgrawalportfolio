import type { Metadata } from "next";
import CaseStudy from "../../../components/CaseStudy";
import VenuePlanner from "../../../components/VenuePlanner";
import { projects } from "../../../data/projects";

const project = projects.find(({ slug }) => slug === "client-portal")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function ClientPortal() {
  return (
    <CaseStudy project={project}>
      <VenuePlanner />
    </CaseStudy>
  );
}
