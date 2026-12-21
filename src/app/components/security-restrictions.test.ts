import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";

const componentsDir = join(process.cwd(), "src", "app", "components");

const readComponent = (fileName: string) =>
  readFileSync(join(componentsDir, fileName), "utf8");

describe("contact form clipboard exception", () => {
  it("marks only the Describe Your Project field as copy/paste enabled", () => {
    const source = readComponent("ContactForm.tsx");
    const messageTextarea = source.match(
      /<textarea[\s\S]*?id="message"[\s\S]*?\/>/,
    );

    assert.ok(messageTextarea, "message textarea should be present");
    assert.match(
      messageTextarea[0],
      /data-allow-copy-paste="true"/,
      "Describe Your Project textarea should opt into copy/paste",
    );
    assert.doesNotMatch(
      source.replace(messageTextarea[0], ""),
      /data-allow-copy-paste="true"/,
      "no other ContactForm field should opt into copy/paste",
    );
  });

  it("skips clipboard and selection blockers for the allowed field target", () => {
    const source = readComponent("SecurityRestrictions.tsx");

    assert.match(
      source,
      /COPY_PASTE_ALLOWED_SELECTOR/,
      "SecurityRestrictions should define a selector for allowed targets",
    );
    assert.match(
      source,
      /closest\(COPY_PASTE_ALLOWED_SELECTOR\)/,
      "SecurityRestrictions should check allowed ancestors before blocking",
    );
    assert.match(
      source,
      /isCopyPasteAllowedTarget\(e\.target\)/,
      "document-level event handlers should use the allowed-target check",
    );
  });
});
