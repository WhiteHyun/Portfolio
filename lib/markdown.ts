import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeStringify from 'rehype-stringify'

type HNode = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: HNode[]; value?: string }

// 문단에 이미지 하나만 있으면 <figure>로 바꾸고, 클릭하면 원본을 새 탭에서 열도록 링크로 감쌉니다.
// alt 텍스트는 캡션으로도 보여 줍니다.
function rehypeZoomableImages() {
  const el = (tagName: string, properties: Record<string, unknown>, children: HNode[]): HNode => ({
    type: 'element',
    tagName,
    properties,
    children,
  })
  const walk = (node: HNode) => {
    node.children = node.children?.map((child) => {
      const kids = child.children?.filter((c) => !(c.type === 'text' && !c.value?.trim())) ?? []
      if (child.tagName === 'p' && kids.length === 1 && kids[0].tagName === 'img') {
        const img = kids[0]
        const src = String(img.properties?.src ?? '')
        const alt = String(img.properties?.alt ?? '')
        img.properties = { ...img.properties, loading: 'lazy' }
        return el('figure', { className: ['zoomable'] }, [
          el('a', { href: src, target: '_blank', rel: 'noopener', 'aria-label': `${alt} — 원본 크기로 보기(새 탭)` }, [
            img,
            el('span', { className: ['zoom-hint'], 'aria-hidden': 'true' }, [{ type: 'text', value: '원본 보기 ↗' }]),
          ]),
          ...(alt ? [el('figcaption', {}, [{ type: 'text', value: alt }])] : []),
        ])
      }
      walk(child)
      return child
    })
  }
  return (tree: HNode) => walk(tree)
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeZoomableImages)
  .use(rehypeSlug)
  .use(rehypeAutolinkHeadings, {
    behavior: 'wrap',
    properties: { className: ['heading-anchor'] },
  })
  .use(rehypePrettyCode, {
    theme: { light: 'github-light', dark: 'github-dark-dimmed' },
    keepBackground: false,
  })
  .use(rehypeStringify)

export async function renderMarkdown(source: string): Promise<string> {
  const file = await processor.process(source)
  return String(file)
}
