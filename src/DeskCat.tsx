import { useEffect } from "react";
import { layout } from "./anchors";
import { sleepingCat } from "./cacheFrames";
export function DeskCat() {
  useEffect(() => {
    function align() {
      if (!document.querySelector(".stage canvas")) layout();
    }
    const observer = new MutationObserver(align);
    observer.observe(document.getElementById("anchors")!, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden"],
    });
    window.addEventListener("resize", align);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", align);
    };
  }, []);
  return (
    <div className="catPlane">
      <div
        className="deskCat"
        style={{ backgroundImage: "url(" + sleepingCat + ")" }}
        title="Pet Cache"
        onClick={() => document.getElementById("cache")?.click()}
      />
    </div>
  );
}
