import React, { useState, useRef, useEffect } from "react";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { places, journeys, travelOrder } from "./journeys";
import { people, film } from "./guide";
import { Face } from "./Faces";
import { Plus, Minus, Scan, ArrowRight } from "lucide-react";
const travelers = [...new Set(journeys.flatMap((j) => j.ids))].sort((a, b) =>
  people[a].name.localeCompare(people[b].name),
);
const coordinates = places.map((p) => new T.Vector3(...p.slice(2, 5)));
function Space({ leg, onPick, visible }) {
  const host = useRef(),
    api = useRef(),
    [flat, mode] = useState(false);
  useEffect(() => {
    const div = host.current,
      canvas = div.querySelector("canvas");
    const ctx = canvas.getContext("webgl2", { antialias: true, alpha: true });
    if (!ctx) {
      mode(true);
      return;
    }
    const renderer = new T.WebGLRenderer({
      canvas,
      context: ctx,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(44, 1, 0.1, 100),
      controls = new OrbitControls(camera, canvas);
    controls.enablePan = false;
    controls.minDistance = 10;
    controls.maxDistance = 35;
    const balls = [],
      labels = [...div.querySelectorAll(".planetName")];
    const light = new T.DirectionalLight("#fffbef", 3);
    light.position.set(-3, 5, 4);
    scene.add(light, new T.AmbientLight(0x788ac9, 1));
    let disposed = false,
      frame,
      curve,
      marker,
      arc;
    const tex = new T.TextureLoader().load("/atlas-earth.jpg", () => {
      if (!disposed) render();
    });
    tex.colorSpace = T.SRGBColorSpace;
    const sphere = new T.SphereGeometry(1, 48, 32);
    places.forEach(([name, type, x, y, z, c], i) => {
      const earth = name.startsWith("Earth"),
        size = i === 0 ? 0.78 : earth ? 0.48 : 0.34;
      const ball = new T.Mesh(
        sphere,
        new T.MeshStandardMaterial({
          color: i === 0 ? "white" : c,
          map: earth ? tex : null,
          emissive: c,
          emissiveIntensity: earth ? 0.12 : 0.24,
          roughness: 0.86,
        }),
      );
      ball.position.set(x, y, z);
      ball.scale.setScalar(size);
      ball.rotation.y = 2.6 + i;
      balls.push(ball);
      scene.add(ball);
      const ring = new T.Mesh(
        new T.RingGeometry(size * 1.15, size * 1.19, 64),
        new T.MeshBasicMaterial({
          color: c,
          side: T.DoubleSide,
          transparent: true,
          opacity: 0.65,
        }),
      );
      ring.rotation.x = 1.15;
      ring.rotation.y = 0.42;
      ball.add(ring);
      ring.scale.setScalar(1 / size);
    });
    const stars = new T.BufferGeometry();
    const pts = Array.from({ length: 4000 }, () =>
      new T.Vector3().randomDirection().multiplyScalar(39),
    );
    stars.setFromPoints(pts);
    scene.add(
      new T.Points(
        stars,
        new T.PointsMaterial({ color: 0xc5e8ff, size: 0.064 }),
      ),
    );
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let route;
    function render() {
      renderer.render(scene, camera);
      const boxes = [];
      const order = [route?.from, route?.to, ...balls.keys()];
      for (const i of new Set(order)) {
        if (i == null) continue;
        const v = balls[i].position.clone().project(camera),
          label = labels[i],
          x = ((v.x + 1) * div.clientWidth) / 2,
          y = ((1 - v.y) * div.clientHeight) / 2;
        label.style.left = x + "px";
        label.style.top = y + "px";
        const important = route && (route.from === i || route.to === i);
        const clash = boxes.some(
          ([a, b]) => Math.abs(x - a) < 104 && Math.abs(y - b) < 27,
        );
        label.style.display =
          (!important && clash) || Math.abs(v.x) > 0.99 || Math.abs(v.y) > 0.99
            ? "none"
            : "";
        label.classList.toggle("lit", !!important);
        if (!label.style.display) boxes.push([x, y]);
      }
    }
    const reset = () => {
      camera.position.set(0, 1, Math.max(12, Math.min(29, 18 / camera.aspect)));
      controls.target.set(0, 0, 0);
      controls.update();
      render();
    };
    const resize = new ResizeObserver(() => {
      camera.aspect = div.clientWidth / div.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(div.clientWidth, div.clientHeight, false);
      reset();
    });
    resize.observe(div);
    controls.addEventListener("change", render);
    const ray = new T.Raycaster();
    let down;
    canvas.onpointerdown = (e) => (down = [e.clientX, e.clientY]);
    canvas.onclick = (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6)
        return;
      const r = canvas.getBoundingClientRect();
      ray.setFromCamera(
        {
          x: ((e.clientX - r.left) / r.width) * 2 - 1,
          y: 1 - (2 * (e.clientY - r.top)) / r.height,
        },
        camera,
      );
      const hit = ray.intersectObjects(balls, false)[0];
      if (hit) labels[balls.indexOf(hit.object)].click();
    };
    function animate(t) {
      if (
        !document.hidden &&
        curve &&
        div.getBoundingClientRect().bottom > 0 &&
        div.getBoundingClientRect().top < innerHeight
      ) {
        marker.position.copy(
          curve.getPointAt(reduced ? 0.5 : (t % 5000) / 5000),
        );
        renderer.render(scene, camera);
      }
      if (!reduced) frame = requestAnimationFrame(animate);
    }
    function clear() {
      cancelAnimationFrame(frame);
      if (arc) {
        scene.remove(arc, marker);
        arc.geometry.dispose();
        arc.material.dispose();
        marker.material.dispose();
        arc = null;
        curve = null;
      }
    }
    api.current = {
      reset,
      zoom: (k) => {
        camera.position.multiplyScalar(k);
        controls.update();
        render();
      },
      set: (j) => {
        clear();
        route = j;
        if (j) {
          const a = coordinates[j.from],
            b = coordinates[j.to],
            mid = a
              .clone()
              .lerp(b, 0.5)
              .add(new T.Vector3(0, 1.3, 1.2));
          curve = new T.QuadraticBezierCurve3(a, mid, b);
          arc = new T.Mesh(
            new T.TubeGeometry(curve, 72, 0.026, 8),
            new T.MeshBasicMaterial({ color: "#ffc16b" }),
          );
          marker = new T.Mesh(
            sphere,
            new T.MeshBasicMaterial({ color: "#ffffff" }),
          );
          marker.scale.setScalar(0.11);
          scene.add(arc, marker);
          animate(0);
        }
        render();
      },
    };
    return () => {
      disposed = true;
      resize.disconnect();
      clear();
      controls.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      tex.dispose();
      renderer.dispose();
      canvas.onclick = null;
      canvas.onpointerdown = null;
    };
  }, []);
  useEffect(() => {
    api.current?.set(visible ? leg : null);
  }, [leg, visible]);
  return (
    <div className={"space3d" + (flat ? " fallback" : "")} ref={host}>
      {flat && (
        <p>
          3D rendering is unavailable. Choose a location to explore the same
          journeys.
        </p>
      )}
      <canvas aria-label="3D multiverse. Drag to rotate, scroll to zoom or select a world below." />
      {places.map(([name], i) => (
        <button className="planetName" key={name} onClick={() => onPick(i)}>
          {name}
        </button>
      ))}
      {!flat && (
        <div className="zoom">
          <button aria-label="Zoom out" onClick={() => api.current.zoom(1.25)}>
            <Minus />
          </button>
          <button aria-label="Reset view" onClick={() => api.current.reset()}>
            <Scan />
          </button>
          <button aria-label="Zoom in" onClick={() => api.current.zoom(0.8)}>
            <Plus />
          </button>
        </div>
      )}
    </div>
  );
}
export default function Universe({ id, safe }) {
  const [who, filter] = useState(-1),
    [world, choose] = useState(-1),
    [i, set] = useState(journeys[id] ? id : 0),
    [show, reveal] = useState(false);
  const leg = journeys[i],
    visible = safe(leg.work) || show;
  const available = travelOrder.filter(
    (j) =>
      (world < 0 || j.to === world || j.from === world) &&
      (who < 0 || j.ids.includes(who)),
  );
  const change = (n) => {
    set(n);
    reveal(false);
  };
  function pick(n) {
    filter(-1);
    choose(n);
    change(
      travelOrder.find((j) => n === -1 || j.from === n || j.to === n).index,
    );
  }
  const idx = available.indexOf(leg);
  return (
    <section className="cosmos">
      <div className="tag">Multiverse explorer</div>
      <h2>Between worlds</h2>
      <p>
        Drag to orbit. Pick a world or traveler to follow a route. Distances are
        illustrative.
      </p>
      <div className="picker">
        <select
          aria-label="World"
          value={world}
          onChange={(e) => pick(+e.target.value)}
        >
          <option value={-1}>All worlds</option>
          {places.map(([name], n) => (
            <option key={name} value={n}>
              {name}
            </option>
          ))}
        </select>
        <select
          aria-label="Traveler"
          value={who}
          onChange={(e) => {
            const n = +e.target.value;
            filter(n);
            choose(-1);
            change(
              travelOrder.find((j) => n === -1 || j.ids.includes(n)).index,
            );
          }}
        >
          <option value={-1}>All travelers</option>
          {travelers.map((n) => (
            <option key={n} value={n}>
              {people[n].name}
            </option>
          ))}
        </select>
        {world >= 0 && (
          <a
            href={
              "#" +
              (world < 4 ? "world/" + world : "chapter/" + places[world][6])
            }
          >
            {places[world][1]} <ArrowRight />
          </a>
        )}
      </div>
      <div className="mapLayout">
        <Space leg={leg} onPick={pick} visible={visible} />
        <section className="flight">
          <small>
            Journey {idx + 1} of {available.length}
          </small>
          <h3>{film(leg.work).title}</h3>
          {visible ? (
            <>
              <strong>
                {places[leg.from][0]} → {places[leg.to][0]}
              </strong>
              <p>
                <em>{leg.kind}</em> · {leg.method}
              </p>
              <small className="routeStatus" data-status={leg.verification}>
                {leg.verification}
              </small>
              <p>{leg.text}</p>
              <div className="chips">
                {leg.ids.map((n) => (
                  <a href={"#person/" + n} key={n}>
                    <Face id={n} />
                    {people[n].name}
                  </a>
                ))}
              </div>
            </>
          ) : (
            <>
              <p>
                The route and its passengers are hidden to protect the story.
              </p>
              <button className="secondary" onClick={() => reveal(true)}>
                Reveal route
              </button>
            </>
          )}
          <div className="picker">
            {[-1, 1].map((d) => (
              <button
                className="secondary"
                key={d}
                disabled={available.length < 2}
                onClick={() =>
                  change(
                    available[(idx + d + available.length) % available.length]
                      .index,
                  )
                }
              >
                {d === 1 ? "Next" : "Previous"}
              </button>
            ))}
          </div>
          <a href={"#film/" + leg.work}>
            Open story <ArrowRight />
          </a>
        </section>
      </div>
      <div className="chips">
        {available.map((j, k) => (
          <button
            key={j.index}
            aria-pressed={j === leg}
            onClick={() => change(j.index)}
          >
            {k + 1} ·{" "}
            {safe(j.work)
              ? places[j.from][0] +
                " → " +
                places[j.to][0] +
                (j.verification === "Unconfirmed" ? " · Unconfirmed" : "")
              : film(j.work).title}
          </button>
        ))}
      </div>
    </section>
  );
}
