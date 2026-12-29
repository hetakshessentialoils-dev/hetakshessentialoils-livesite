import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { FAQSection } from "@/components/FAQSection";
import { RelatedProducts } from "@/components/RelatedProducts";
import { getProductFaqs } from "@/data/product-faqs";
import type {
  CleanProductContentBlock,
  CleanProductFlowItem,
  CleanProductPage,
} from "@/lib/types";
import styles from "./LavenderProductPage.module.css";

const sectionIds = [
  "overview",
  "process",
  "industries",
  "buying-guide",
  "us-supply",
  "origins",
  "safe-use",
  "enquire",
];
const industryIcons = ["fa-flask", "fa-tint", "fa-home", "fa-leaf"];

function Copy({ text }: { text: string }) {
  return <p dangerouslySetInnerHTML={{ __html: text }} />;
}

function Blocks({ blocks }: { blocks: CleanProductContentBlock[] }) {
  return blocks.map((block, index) => {
    if (block.type === "heading") return <h3 key={index}>{block.text}</h3>;
    if (block.type === "paragraph")
      return <Copy key={index} text={block.text} />;
    if (block.type === "list")
      return (
        <ul key={index} className={styles.checklist}>
          {block.items.map((text) => (
            <li key={text} dangerouslySetInnerHTML={{ __html: text }} />
          ))}
        </ul>
      );
    const table = block.table;
    return (
      <div key={index} className={styles.tableWrap}>
        <table>
          <thead>
            <tr>
              <th scope="col">{table.labelHeader}</th>
              <th scope="col">{table.valueHeader}</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  });
}

function Documents({ coa, msds }: { coa?: string; msds?: string }) {
  return (
    <div className={styles.documents}>
      {coa && (
        <a href={coa} target="_blank" rel="noopener noreferrer">
          <i className="fa fa-file-text-o" aria-hidden="true" /> COA{" "}
          <span aria-hidden="true">↗︎</span>
        </a>
      )}
      {msds && (
        <a href={msds} target="_blank" rel="noopener noreferrer">
          <i className="fa fa-file-text-o" aria-hidden="true" /> MSDS{" "}
          <span aria-hidden="true">↗︎</span>
        </a>
      )}
    </div>
  );
}

function IndustryCards({ item }: { item: CleanProductFlowItem }) {
  const cards: { title: string; blocks: CleanProductContentBlock[] }[] = [];
  for (const block of item.content ?? []) {
    if (block.type === "heading") cards.push({ title: block.text, blocks: [] });
    else cards[cards.length - 1]?.blocks.push(block);
  }
  return (
    <div className={styles.industryGrid}>
      {cards.map((card, index) => (
        <article className={styles.industryCard} key={card.title}>
          <span className={styles.icon}>
            <i className={`fa ${industryIcons[index]}`} aria-hidden="true" />
          </span>
          <h3>{card.title}</h3>
          <Blocks blocks={card.blocks} />
        </article>
      ))}
    </div>
  );
}

export function LavenderProductPage({ data }: { data: CleanProductPage }) {
  const sections = data.contentFlow ?? [];
  const overview = sections[0];
  const closing = sections[7];
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="lavender-title">
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/essential-oils">Essential Oils</Link>
            <span aria-hidden="true">/</span>
            <span>Lavender Oil</span>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>
                BOTANICAL INGREDIENT · BULK ENQUIRIES
              </span>
              <h1 id="lavender-title">
                Lavender <em>Oil.</em>
              </h1>
              <p className={styles.subtitle}>{data.heading}</p>
              <aside
                className={styles.specCard}
                aria-labelledby="lavender-specs"
              >
                <span className={styles.eyebrow}>AT A GLANCE</span>
                <h2 id="lavender-specs">Product specifications</h2>
                <dl>
                  {data.specs?.map((spec) => (
                    <div key={spec.label}>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <Documents coa={data.coa} msds={data.msds} />
              </aside>
              <div className={styles.actions}>
                <a className={styles.primary} href="#enquire">
                  Request a quote <span aria-hidden="true">↗︎</span>
                </a>
                <a className={styles.secondary} href="#process">
                  Explore the process <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className={styles.tags}>
                <span>Floral & herbal</span>
                <span>Steam distilled</span>
                <span>Industry applications</span>
              </div>
            </div>
            <div className={styles.visual}>
              <span className={styles.visualLabel}>LAVANDULA ANGUSTIFOLIA</span>
              <Image
                src={data.image}
                alt={data.imageAlt}
                width={600}
                height={600}
                priority
                className={styles.productImage}
              />
              <div className={styles.imageCaption}>
                <span>THE AROMATIC PROFILE</span>
                <strong>Soft floral. Fresh herbal.</strong>
                <small>For your next formulation.</small>
              </div>
            </div>
          </div>
          <dl className={styles.factStrip}>
            {[
              data.specs?.[0],
              data.specs?.[2],
              data.specs?.[3],
              data.specs?.[5],
            ].map(
              (spec) =>
                spec && (
                  <div key={spec.label}>
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ),
            )}
          </dl>
        </div>
      </section>

      <nav className={styles.jumpNav} aria-label="Lavender page sections">
        <div className={styles.container}>
          <a href="#overview">Overview</a>
          <a href="#process">The process</a>
          <a href="#industries">Industry uses</a>
          <a href="#buying-guide">Buying guide</a>
          <a href="#lavender-faq">FAQs</a>
          <a href="#enquire">
            Enquire <span aria-hidden="true">↗︎</span>
          </a>
        </div>
      </nav>

      <div className={styles.container}>
        <section id="overview" className={styles.overview}>
          <div className={styles.reading}>
            <span className={styles.eyebrow}>
              01 / GET TO KNOW THE INGREDIENT
            </span>
            <h2>{overview?.title}</h2>
            {data.paragraphs.map((text) => (
              <Copy key={text} text={text} />
            ))}
            <Blocks blocks={overview?.content ?? []} />
          </div>
        </section>

        {sections.slice(1, 7).map((item, offset) => {
          const index = offset + 1;
          const isProcess = index === 1;
          const isIndustries = index === 2;
          return (
            <section
              key={item.title}
              id={sectionIds[index]}
              className={`${styles.section} ${isProcess ? styles.process : ""} ${isIndustries ? styles.industries : ""} ${index === 6 ? styles.safety : ""}`}
            >
              <div className={styles.sectionTop}>
                <span className={styles.eyebrow}>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {isProcess
                    ? "FROM FLOWER TO OIL"
                    : isIndustries
                      ? "MADE FOR YOUR INDUSTRY"
                      : "FORMULATE WITH CONFIDENCE"}
                </span>
                {isIndustries && (
                  <span className={styles.smallNote}>
                    One ingredient. Many possibilities.
                  </span>
                )}
              </div>
              <h2>{item.title}</h2>
              {isIndustries ? (
                <IndustryCards item={item} />
              ) : (
                <Blocks blocks={item.content ?? []} />
              )}
              {item.type === "variant" && (
                <Documents coa={item.coa} msds={item.msds} />
              )}
            </section>
          );
        })}

        <section id="enquire" className={styles.enquiry}>
          <div>
            <span className={styles.eyebrow}>
              LET’S TALK ABOUT YOUR NEXT BATCH
            </span>
            <h2>{closing?.title}</h2>
            <Blocks blocks={closing?.content ?? []} />
            <ul className={styles.enquiryNotes}>
              <li>Tell us your application</li>
              <li>Include quantity & destination</li>
              <li>Share your specification</li>
            </ul>
          </div>
          <div className={styles.formCard}>
            <h3>Start your enquiry</h3>
            <p>Share a few details about your requirement.</p>
            <ContactForm source={data.enquirySource} formId="lavender-quote" />
          </div>
        </section>
      </div>
      <div id="lavender-faq" className={styles.faq}>
        <FAQSection faqs={getProductFaqs(data.slug) ?? []} />
      </div>
      <RelatedProducts currentSlug={data.slug} />
    </div>
  );
}
