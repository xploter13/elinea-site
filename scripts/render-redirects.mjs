import { siteRedirects } from '../app/data/siteRoutes.ts'

process.stdout.write('absolute_redirect off;\n\n')
for (const [from, to] of Object.entries(siteRedirects)) {
  for (const path of [from, from + '/']) {
    process.stdout.write(`location = ${path} { return 301 ${to}$is_args$args; }\n`)
  }
}
