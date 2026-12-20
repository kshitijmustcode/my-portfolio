import {
  Raycaster,
  Vector2,
  type Scene,
  type Camera,
  type Object3D,
} from "three";

export function enablePicking(room: Scene, camera: Camera) {
  const ray = new Raycaster(),
    point = new Vector2();
  const hint = document.createElement("div");
  hint.className = "objectHint";
  hint.hidden = true;
  document.body.append(hint);
  function pick(e: MouseEvent) {
    if (
      !document.querySelector(".desk") ||
      document.querySelector("dialog[open]") ||
      (e.target as Element).closest("main,header,footer,button,a,.desk,dialog")
    )
      return;
    const frame = document.querySelector(".stage")?.getBoundingClientRect();
    if (!frame || e.clientY < frame.top || e.clientY > frame.bottom) return;
    point.set(
      ((e.clientX - frame.left) / frame.width) * 2 - 1,
      1 - ((e.clientY - frame.top) / frame.height) * 2,
    );
    ray.setFromCamera(point, camera);
    let node: Object3D | null =
      ray
        .intersectObjects(room.children)
        .find((h) => h.object.type !== "LineSegments")?.object ?? null;
    while (node && !node.userData.action) node = node.parent;
    return node ? document.getElementById(node.userData.action) : null;
  }
  function hover(e: PointerEvent) {
    const target = pick(e);
    document.body.style.cursor = target ? "pointer" : "";
    hint.hidden = !target || e.pointerType === "touch";
    if (target) {
      hint.textContent = target.title || target.ariaLabel || target.innerText;
      hint.style.left = Math.min(innerWidth - 165, e.clientX + 15) + "px";
      hint.style.top = e.clientY + 16 + "px";
    }
  }
  function click(e: MouseEvent) {
    const target = pick(e);
    hint.hidden = true;
    target?.click();
  }
  window.addEventListener("pointermove", hover);
  window.addEventListener("click", click);
  return () => {
    window.removeEventListener("pointermove", hover);
    window.removeEventListener("click", click);
    hint.remove();
    document.body.style.cursor = "";
  };
}
