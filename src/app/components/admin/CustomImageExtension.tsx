import Image from '@tiptap/extension-image';
import { mergeAttributes } from '@tiptap/core';
import { Plugin, PluginKey, NodeSelection } from '@tiptap/pm/state';

export const CustomImageExtension = Image.extend({
  name: 'customImage',

  selectable: true,
  atom: true,

  addAttributes() {
    return {
      ...this.parent?.(),
      align: {
        default: null,
        parseHTML: element => {
          return element.getAttribute('data-align') ||
            (element.style.cssFloat ? element.style.cssFloat :
              (element.style.display === 'block' && element.style.marginLeft === 'auto' ? 'center' :
                element.style.textAlign || null));
        },
        renderHTML: attributes => {
          if (!attributes.align) {
            return {};
          }
          return {
            'data-align': attributes.align,
          };
        },
      },
      href: {
        default: null,
        parseHTML: element => {
          const parent = element.parentElement;
          if (parent?.tagName === 'A') {
            return parent.getAttribute('href');
          }
          return null;
        },
        renderHTML: attributes => {
          if (!attributes.href) {
            return {};
          }
          return {};
        },
      },
      target: {
        default: null,
        parseHTML: element => {
          const parent = element.parentElement;
          if (parent?.tagName === 'A') {
            return parent.getAttribute('target') || null;
          }
          return null;
        },
        renderHTML: attributes => {
          if (!attributes.target) {
            return {};
          }
          return {};
        },
      },
      rel: {
        default: null,
        parseHTML: element => {
          const parent = element.parentElement;
          if (parent?.tagName === 'A') {
            return parent.getAttribute('rel') || null;
          }
          return null;
        },
        renderHTML: attributes => {
          if (!attributes.rel) {
            return {};
          }
          return {};
        },
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'img[src]',
        getAttrs: (node) => {
          const img = node as HTMLImageElement;
          const parent = img.parentElement;
          const align = img.getAttribute('data-align') ||
            img.style.cssFloat ||
            (img.style.display === 'block' && img.style.marginLeft === 'auto' ? 'center' : null) ||
            img.style.textAlign ||
            (parent?.style.textAlign) ||
            null;

          let href = null;
          let target = null;
          let rel = null;

          if (parent?.tagName === 'A') {
            href = parent.getAttribute('href');
            target = parent.getAttribute('target');
            rel = parent.getAttribute('rel');
          }

          return {
            src: img.getAttribute('src'),
            alt: img.getAttribute('alt'),
            title: img.getAttribute('title'),
            align,
            href,
            target,
            rel,
          };
        },
      },
    ];
  },

  renderHTML({ node, HTMLAttributes }) {
    // Per-attribute renderHTML intentionally returns {} for href/target/rel/align
    // to keep them off the raw <img> tag, so read them from node.attrs directly.
    const { href, target, rel, align } = node.attrs;

    let alignStyle = '';
    if (align === 'center') {
      alignStyle = 'display: block; margin-left: auto; margin-right: auto; text-align: center;';
    } else if (align === 'left') {
      alignStyle = 'float: left; margin-right: 1.5rem; margin-bottom: 1rem;';
    } else if (align === 'right') {
      alignStyle = 'float: right; margin-left: 1.5rem; margin-bottom: 1rem;';
    }

    const imgAttributes = mergeAttributes(
      HTMLAttributes,
      {
        class: 'max-w-full h-auto rounded-lg',
      },
      align ? {
        'data-align': align,
        style: alignStyle,
      } : {}
    );

    const img: [string, Record<string, string | undefined>] = ['img', imgAttributes];

    if (href) {
      const linkAttributes: Record<string, string> = { href, 'data-image-link': 'true' };
      if (target) linkAttributes.target = target;
      if (rel) linkAttributes.rel = rel;

      if (alignStyle) {
        linkAttributes.style = alignStyle;
        if (align === 'center') {
          imgAttributes.style = 'display: inline-block;';
        } else {
          imgAttributes.style = '';
        }
      }

      return ['a', linkAttributes, ['img', imgAttributes]];
    }

    return img;
  },

  addCommands() {
    return {
      ...this.parent?.(),
      setImageAlign: (align: 'left' | 'center' | 'right' | null) => ({ commands }) => {
        return commands.updateAttributes('customImage', { align });
      },
      setImageLink: (attrs: { href: string; target?: string; rel?: string | null } | null) => ({ commands }) => {
        if (attrs) {
          return commands.updateAttributes('customImage', {
            href: attrs.href,
            target: attrs.target || null,
            rel: attrs.rel || null
          });
        }
        return commands.updateAttributes('customImage', {
          href: null,
          target: null,
          rel: null
        });
      },
    };
  },

  addProseMirrorPlugins() {
    const extensionThis = this;
    return [
      new Plugin({
        key: new PluginKey('customImageClick'),
        props: {
          handleClickOn(view, pos, node, nodePos, event) {
            const target = event.target as HTMLElement | null;
            if (!target) return false;

            const isImg = target.tagName === 'IMG';
            const imgChild = !isImg ? target.querySelector('img') : null;
            if (!isImg && !imgChild) return false;

            // Prevent <a> wrapper from navigating for linked images
            event.preventDefault();

            const { state } = view;
            const { doc } = state;

            if (node.type.name === extensionThis.name) {
              const tr = state.tr.setSelection(NodeSelection.create(doc, nodePos));
              view.dispatch(tr);
              return true;
            }

            // Check if we clicked inside a parent node containing an image
            let imagePos = -1;
            doc.nodesBetween(
              Math.max(0, nodePos),
              Math.min(doc.content.size, nodePos + node.nodeSize),
              (child, childPos) => {
                if (child.type.name === extensionThis.name) {
                  imagePos = childPos;
                }
              },
            );

            if (imagePos !== -1) {
              const tr = state.tr.setSelection(NodeSelection.create(doc, imagePos));
              view.dispatch(tr);
              return true;
            }

            return false;
          },

          handleClick(view, pos, event) {
            const target = event.target as HTMLElement | null;
            if (!target) return false;

            const imgEl = target.closest('img') || (target.tagName === 'A' ? target.querySelector('img') : null);
            if (!imgEl) return false;

            // Walk up to find the ProseMirror node position for this image
            const domPos = view.posAtDOM(imgEl, 0);
            if (domPos < 0) return false;

            const $pos = view.state.doc.resolve(domPos);
            for (let d = $pos.depth + 1; d > 0; d--) {
              const n = d > $pos.depth ? $pos.nodeAfter : $pos.node(d);
              const nPos = d > $pos.depth ? $pos.pos : $pos.before(d);
              if (n && n.type.name === extensionThis.name) {
                event.preventDefault();
                const tr = view.state.tr.setSelection(NodeSelection.create(view.state.doc, nPos));
                view.dispatch(tr);
                return true;
              }
            }

            return false;
          },
        },
      }),
    ];
  },
});
