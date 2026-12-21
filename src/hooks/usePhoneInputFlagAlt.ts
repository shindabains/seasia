import { useEffect, type RefObject } from "react";
import { getCountry } from "react-international-phone";

function applyPhoneFlagAlt(container: HTMLElement) {
  container
    .querySelectorAll<HTMLImageElement>("img[data-country]")
    .forEach((img) => {
      const iso2 = img.dataset.country;
      if (!iso2) return;

      const country = getCountry({ field: "iso2", value: iso2 });
      img.alt = country?.name ? `Flag of ${country.name}` : "Country flag";
    });
}

/** Sets descriptive alt text on react-international-phone flag images. */
export function usePhoneInputFlagAlt(
  containerRef: RefObject<HTMLElement | null>,
  deps: ReadonlyArray<unknown> = [],
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    applyPhoneFlagAlt(container);

    const observer = new MutationObserver(() => applyPhoneFlagAlt(container));
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-country"],
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run when phone/country UI updates
  }, [containerRef, ...deps]);
}
