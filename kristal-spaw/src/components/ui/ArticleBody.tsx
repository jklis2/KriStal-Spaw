import type { ArticleBlock, ArticleSection } from "@/consts/guideArticles";
import { bindShortWords } from "@/lib/typography";

function Block({ block }: { block: ArticleBlock }) {
  if (typeof block === "string") return <p>{bindShortWords(block)}</p>;
  if ("subheading" in block) return <h3>{bindShortWords(block.subheading)}</h3>;

  const List = block.ordered ? "ol" : "ul";
  return <List>{block.list.map((item) => <li key={item}>{bindShortWords(item)}</li>)}</List>;
}

export default function ArticleBody({ sections }: { sections: ArticleSection[] }) {
  return (
    <div className="longform text-[1.125rem]">
      {sections.map(({ heading, blocks }) => (
        <section key={heading}>
          <h2>{bindShortWords(heading)}</h2>
          <div>
            {blocks.map((block, index) => <Block key={index} block={block} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
