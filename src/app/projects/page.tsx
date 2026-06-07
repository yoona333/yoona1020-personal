import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/section-header";
import { projects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "项目",
  description:
    "Yoona 的 Web3 项目展示，包括 ZAMA FHE 盲拍、EIP-7702 批量代付、Chainlink VRF、Uniswap V2 MVP、NFT Marketplace 和 AI × Web3 学习记录。",
};

export default function ProjectsPage() {
  return (
    <div>
      <section className="border-b border-border-soft">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeader
            eyebrow="Projects"
            title="项目不是只放 GitHub 链接，而是讲清楚它解决了什么问题"
            description="每个项目都会按“问题、我负责的部分、技术栈、亮点、截图和链接”来整理。当前版本先把结构搭好，真实截图和 Demo 链接补齐后就可以作为作品集入口。"
          />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:px-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </div>
  );
}
