export class SynestiaToMarkdown {
  static convert(pageData: any, aiMetadata: any) {
    console.log("Converting binary .page format to standardized Markdown with LaTeX...");
    let md = `# Notebook Export\n\n`;
    if (aiMetadata?.equations) {
      md += `## Equations\n$$ ${aiMetadata.equations} $$\n`;
    }
    return md;
  }
}
