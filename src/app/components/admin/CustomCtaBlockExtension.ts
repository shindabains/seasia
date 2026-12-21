import { mergeAttributes, Node } from '@tiptap/core';
import { Plugin, PluginKey, NodeSelection } from '@tiptap/pm/state';
import {
  BlogCtaBlockAttributes,
  CTA_BLOCK_DEFAULTS,
  encodeCtaConfigAttribute,
  getCtaBlockStyle,
  getCtaButtonStyle,
  getCtaDescriptionStyle,
  getCtaImageStyle,
  getCtaMediaStyle,
  getCtaTitleStyle,
  normalizeCtaBlockAttributes,
  readCtaConfigFromElement,
} from '@/lib/blog/cta-block';

export const CustomCtaBlockExtension = Node.create({
  name: 'customCtaBlock',

  group: 'block',
  atom: true,
  selectable: true,
  draggable: true,
  defining: true,

  addAttributes() {
    return Object.fromEntries(
      Object.entries(CTA_BLOCK_DEFAULTS).map(([key, value]) => [
        key,
        {
          default: value,
        },
      ]),
    );
  },

  parseHTML() {
    return [
      {
        tag: 'section[data-type="custom-cta-block"]',
        getAttrs: (node) => readCtaConfigFromElement(node as HTMLElement),
      },
      {
        tag: 'div[data-type="custom-cta-block"]',
        getAttrs: (node) => readCtaConfigFromElement(node as HTMLElement),
      },
    ];
  },

  renderHTML({ node, HTMLAttributes }) {
    const config = normalizeCtaBlockAttributes(node.attrs as Partial<BlogCtaBlockAttributes>);
    const hasImage = Boolean(config.imageUrl);
    const sectionClass = `blog-cta-block${hasImage ? ' blog-cta-block--with-image' : ''}`;
    const buttonClass = `blog-cta-button blog-cta-button--${config.buttonVariant}`;
    const children: unknown[] = [
      [
        'div',
        { class: 'blog-cta-content' },
        ['h2', { class: 'blog-cta-title', style: getCtaTitleStyle() }, config.title],
        config.subtitle
          ? ['p', { class: 'blog-cta-description', style: getCtaDescriptionStyle() }, config.subtitle]
          : ['p', { class: 'blog-cta-description blog-cta-description--empty', style: 'display: none' }, ''],
        ['a', { class: buttonClass, href: config.buttonUrl, style: getCtaButtonStyle(config) }, config.buttonText],
      ],
    ];

    if (hasImage) {
      children.push([
        'div',
        { class: 'blog-cta-media', style: getCtaMediaStyle() },
        ['img', { src: config.imageUrl, alt: config.imageAlt, loading: 'lazy', style: getCtaImageStyle() }],
      ]);
    }

    return [
      'section',
      mergeAttributes(HTMLAttributes, {
        class: sectionClass,
        'data-type': 'custom-cta-block',
        'data-cta-config': encodeCtaConfigAttribute(config),
        style: getCtaBlockStyle(config),
      }),
      ...children,
    ];
  },

  addProseMirrorPlugins() {
    const extensionName = this.name;

    return [
      new Plugin({
        key: new PluginKey('customCtaBlockSelection'),
        props: {
          handleClickOn(view, _pos, node, nodePos, event) {
            const target = event.target as HTMLElement | null;
            if (!target?.closest('[data-type="custom-cta-block"]')) return false;
            if (node.type.name !== extensionName) return false;

            event.preventDefault();
            view.dispatch(view.state.tr.setSelection(NodeSelection.create(view.state.doc, nodePos)));
            return true;
          },
        },
      }),
    ];
  },
});
