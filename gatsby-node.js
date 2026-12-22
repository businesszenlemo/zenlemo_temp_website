const fs = require("fs")
const path = require("path")

const SITE = "https://zenlemo.com"
const schemaDir = path.join(__dirname, "src/data/schema")
const readSchema = f => JSON.parse(fs.readFileSync(path.join(schemaDir, f), "utf8"))

const ORGANIZATION = readSchema("organization.json")
const FAQ = readSchema("faq.json")
const SERVICES = readSchema("services.json")

const abs = p => SITE + p

/** Home > ... > this page */
const breadcrumb = trail => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
})

const blogPosting = page => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: page.title.replace(/\s*\|\s*ZenLemo\s*$/, ""),
  description: page.description,
  image: page.image ? abs(page.image) : undefined,
  author: { "@type": "Organization", name: "Team ZenLemo", url: SITE },
  publisher: {
    "@type": "Organization",
    name: "ZenLemo",
    logo: { "@type": "ImageObject", url: abs("/images/img10.webp") },
  },
  datePublished: page.datePublished,
  dateModified: page.datePublished,
  inLanguage: "en-IN",
  articleSection: page.category || undefined,
  mainEntityOfPage: { "@type": "WebPage", "@id": abs(page.path) },
})

/** JSON-LD for one page, as an array of blocks. */
function schemaFor(page) {
  const title = page.title.replace(/\s*\|\s*ZenLemo\s*$/, "")

  if (page.path === "/") return [ORGANIZATION]

  if (page.route.startsWith("blog/")) {
    return [
      blogPosting(page),
      breadcrumb([{ name: "Blog", path: "/blog/" }, { name: title, path: page.path }]),
    ]
  }

  const trail = breadcrumb([{ name: title, path: page.path }])

  if (page.path === "/pricing/") return [FAQ, trail]
  if (SERVICES[page.path]) return [SERVICES[page.path], trail]
  return [trail]
}

/**
 * One static page per JSON file in src/data/pages.
 * Adding a file there is all it takes to add a route.
 */
exports.createPages = async ({ actions, reporter }) => {
  const { createPage } = actions
  const dir = path.join(__dirname, "src/data/pages")
  const template = path.resolve("src/templates/Page.js")
  const files = fs.readdirSync(dir).filter(f => f.endsWith(".json"))

  let withSchema = 0
  files.forEach(file => {
    const page = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))
    const schema = schemaFor(page)
    if (schema.length) withSchema++

    createPage({
      path: page.path,
      component: template,
      context: {
        pagePath: page.path,
        title: page.title,
        description: page.description || "",
        html: page.html,
        schema,
      },
    })
  })

  reporter.info(`created ${files.length} pages from src/data/pages (${withSchema} with JSON-LD)`)
}
