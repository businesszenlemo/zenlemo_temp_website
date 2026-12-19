const fs = require("fs")
const path = require("path")

/**
 * Builds one static page per route from the JSON in src/data/pages.
 * Adding a file there is all it takes to add a route, which is how the blog
 * articles will be added.
 */
exports.createPages = async ({ actions, reporter }) => {
  const { createPage } = actions
  const dir = path.join(__dirname, "src/data/pages")
  const template = path.resolve("src/templates/Page.js")

  const files = fs.readdirSync(dir).filter(f => f.endsWith(".json"))

  files.forEach(file => {
    const page = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))
    createPage({
      path: page.path,
      component: template,
      context: {
        pagePath: page.path,
        title: page.title,
        description: page.description || "",
        html: page.html,
      },
    })
  })

  reporter.info(`created ${files.length} pages from src/data/pages`)
}
