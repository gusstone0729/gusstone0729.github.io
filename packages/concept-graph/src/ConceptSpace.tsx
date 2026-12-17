import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { inkLine } from "./ink";
import type { ConceptGraphData, GraphTone, Locale } from "./types";
import { ui } from "./ui";
import { Detail } from "./Detail";

function place(position: { x: number; y: number; z: number }): THREE.Vector3 {
  return new THREE.Vector3(position.x * 1.15 - 3.4, 2.2 - position.y * 0.95, position.z * 1.4);
}

export function ConceptSpace({
  data,
  locale,
  picks = true,
  detail = true,
  tone = "paper",
}: {
  data: ConceptGraphData;
  locale: Locale;
  picks?: boolean;
  detail?: boolean;
  tone?: GraphTone;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(data.nodes[0]?.id ?? "");
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const copy = ui[locale];

  useEffect(() => {
    const host = hostRef.current;
    if (!host || data.nodes.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const meshes = new Map<string, THREE.Mesh>();

    for (const item of data.nodes) {
      const geometry = new THREE.SphereGeometry(0.12, 24, 16);
      const material = new THREE.MeshBasicMaterial({ color: tone === "ink" ? "#f4efe4" : "#1c1915" });
      geometries.push(geometry);
      materials.push(material);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(place(item.position));
      mesh.userData.id = item.id;
      scene.add(mesh);
      meshes.set(item.id, mesh);
    }

    for (const edge of data.edges) {
      const from = data.nodes.find((item) => item.id === edge.source);
      const to = data.nodes.find((item) => item.id === edge.target);
      if (!from || !to) continue;
      const start = place(from.position);
      const end = place(to.position);
      const direction = new THREE.Vector3().subVectors(end, start);
      const length = direction.length();
      if (length < 0.001) continue;
      const radius = Math.max(tone === "ink" ? 0.016 : 0.01, edge.weight * (tone === "ink" ? 0.008 : 0.006));
      const geometry = new THREE.CylinderGeometry(radius, radius, length, 8);
      const material = new THREE.MeshBasicMaterial({ color: tone === "ink" ? inkLine(edge.color) : edge.color });
      geometries.push(geometry);
      materials.push(material);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(start).add(end).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      scene.add(mesh);
    }

    let yaw = 0.55;
    let pitch = 0.28;
    const distance = 9.4;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;

    const placeCamera = () => {
      camera.position.set(
        Math.sin(yaw) * Math.cos(pitch) * distance,
        Math.sin(pitch) * distance,
        Math.cos(yaw) * Math.cos(pitch) * distance,
      );
      camera.lookAt(0, 0.15, 0);
    };

    const paint = () => {
      for (const [id, mesh] of meshes) {
        const material = mesh.material as THREE.MeshBasicMaterial;
        const active = id === selectedRef.current;
        material.color.set(active ? (tone === "ink" ? "#e4c88a" : "#7a2f24") : tone === "ink" ? "#f4efe4" : "#1c1915");
        mesh.scale.setScalar(active ? 1.55 : 1);
      }
    };

    const resize = () => {
      const width = host.clientWidth || 320;
      const height = host.clientHeight || 360;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      startX = lastX = event.clientX;
      startY = lastY = event.clientY;
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      yaw += (event.clientX - lastX) * 0.005;
      pitch = Math.max(-0.9, Math.min(0.9, pitch + (event.clientY - lastY) * 0.005));
      lastX = event.clientX;
      lastY = event.clientY;
      placeCamera();
    };
    const onPointerUp = (event: PointerEvent) => {
      const moved = Math.hypot(event.clientX - startX, event.clientY - startY);
      dragging = false;
      if (moved > 5) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const pointer = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects([...meshes.values()])[0];
      const id = hit?.object.userData.id;
      if (typeof id === "string") setSelected(id);
    };

    host.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    placeCamera();

    let frame = 0;
    let running = true;
    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (!running) return;
      if (!reduce && !dragging) {
        yaw += 0.0014;
        placeCamera();
      }
      paint();
      renderer.render(scene, camera);
    };
    loop();

    const onHide = () => {
      running = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onHide);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onHide);
      observer.disconnect();
      host.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [data, tone]);

  return (
    <div className="cg-shell">
      <p className="cg-hint">{detail ? copy.drag : copy.spin}</p>
      <div className="cg-stage" ref={hostRef} aria-hidden="true" />
      {detail ? <Detail data={data} locale={locale} selected={selected} onSelect={setSelected} picks={picks} /> : null}
    </div>
  );
}
