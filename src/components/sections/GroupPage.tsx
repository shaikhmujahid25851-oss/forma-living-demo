import { PageHero } from "@/components/ui/PageHero";
import { ShopBrowser } from "@/components/products/ShopBrowser";
import { GROUPS, groupCategories, type GroupSlug } from "@/data/categories";

export function GroupPage({ group }: { group: GroupSlug }) {
  const g = GROUPS[group];
  return (
    <>
      <PageHero
        eyebrow={g.eyebrow}
        title={g.label}
        description={g.description}
        image={g.image}
        imageAlt={g.imageAlt}
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: g.label }]}
      />
      <ShopBrowser scopeCategories={groupCategories(group)} />
    </>
  );
}

export function groupMetadata(group: GroupSlug) {
  const g = GROUPS[group];
  return {
    title: `${g.label} Furniture`,
    description: g.description,
    openGraph: { title: `${g.label} | FORMA LIVING`, description: g.description },
  };
}
