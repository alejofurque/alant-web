/* Escultura «A»: estudio de forma, no isotipo aprobado.
   Dos patas macizas de bordes redondeados (grafito pulido y acero cepillado), una línea de luz
   mint en el vértice, tres estantes de vidrio y una base fina con su línea de luz.
   Cada parte es un Mesh independiente con su pose de reposo y su vector de despiece, para que el
   scroll pueda separarla y devolverla a su sitio. Unidades: metros de escena (alto ≈ 2,4). */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

export const MEDIDAS = { alto: 2.4, semiluz: 1.22, ancho: 0.4, fondo: 0.5, ranura: 0.03 };

const MINT = new THREE.Color('#97e5b3');

export interface Pose {
  reposo: THREE.Vector3;
  despiece: THREE.Vector3;
  rotDespiece: THREE.Euler;
  capa: number | null;
}

function lienzo(tam: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = c.height = tam;
  return [c, c.getContext('2d')!];
}

// Vetas finas en una dirección: rugosidad y relieve del metal cepillado.
function texturaCepillado(tam: number): THREE.CanvasTexture {
  const [c, g] = lienzo(tam);
  g.fillStyle = '#7a7a7a';
  g.fillRect(0, 0, tam, tam);
  for (let i = 0; i < tam * 3; i++) {
    const y = Math.random() * tam;
    const v = 100 + Math.random() * 70;
    g.strokeStyle = `rgba(${v},${v},${v},${0.06 + Math.random() * 0.16})`;
    g.lineWidth = Math.random() < 0.92 ? 0.5 : 1.2;
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(tam, y + (Math.random() - 0.5) * 2);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 16;
  return t;
}

export function crearMateriales(compacto: boolean) {
  const cepillado = texturaCepillado(compacto ? 1024 : 2048);
  const angulo = Math.atan2(MEDIDAS.alto, MEDIDAS.semiluz);
  const acero = new THREE.MeshPhysicalMaterial({
    name: 'acero-cepillado',
    color: '#c2cac9',
    metalness: 1,
    roughness: 0.22,
    roughnessMap: cepillado,
    bumpMap: cepillado,
    bumpScale: 0.12,
    anisotropy: 0.35,
    anisotropyRotation: -angulo,
    envMapIntensity: 1.05,
  });
  const grafito = new THREE.MeshPhysicalMaterial({
    name: 'grafito-pulido',
    color: '#323c3f',
    metalness: 1,
    roughness: 0.15,
    roughnessMap: cepillado,
    anisotropy: 0.4,
    anisotropyRotation: angulo,
    clearcoat: 0.6,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.1,
  });
  const base = new THREE.MeshPhysicalMaterial({
    name: 'acero-base',
    color: '#b9c2c1',
    metalness: 1,
    roughness: 0.34,
    anisotropy: 0.7,
    envMapIntensity: 0.9,
  });
  const vidrio = new THREE.MeshPhysicalMaterial({
    name: 'vidrio-estante',
    color: '#e9fcef',
    roughness: 0.06,
    transmission: 1,
    thickness: 0.05,
    ior: 1.5,
    attenuationColor: new THREE.Color('#5fcf8d'),
    attenuationDistance: 0.6,
    specularIntensity: 0.8,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    emissive: MINT,
    emissiveIntensity: 0.03,
    envMapIntensity: 1.1,
    transparent: true,
  });
  // Luz por encima de 1: el pase de brillo selectivo la recoge; no la afecta el tono.
  const luz = new THREE.MeshBasicMaterial({
    name: 'luz-mint',
    color: MINT.clone().multiplyScalar(1.9),
    toneMapped: false,
  });
  // Cantos de los estantes: líneas con grosor real en píxeles.
  const canto = new LineMaterial({
    color: MINT,
    linewidth: 1.4,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return { acero, grafito, base, vidrio, luz, canto, texturas: [cepillado] };
}

export type Materiales = ReturnType<typeof crearMateriales>;

const BISEL = {
  bevelEnabled: true,
  bevelThickness: 0.035,
  bevelSize: 0.03,
  bevelSegments: 10,
  curveSegments: 24,
};

const G = MEDIDAS.ranura / 2 + BISEL.bevelSize;
const Y_PUNTA = (MEDIDAS.alto * (MEDIDAS.semiluz - G)) / MEDIDAS.semiluz;
// La pata izquierda termina un poco antes: la derecha corona el vértice, como en la referencia.
const RECORTE_IZQUIERDA = 0.24;

/* Una pata: corte horizontal en la base, canto vertical junto a la ranura del vértice y punta
   redondeada. lado = -1 izquierda, 1 derecha. */
function perfilPata(lado: 1 | -1, recorte = 0): THREE.Shape {
  const { alto: H, semiluz: B, ancho: W } = MEDIDAS;
  const yInterior = (H * (B - W - G)) / B;
  const yTope = Y_PUNTA - recorte;
  const xExterior = (y: number) => B * (1 - y / H);
  const radio = recorte ? 0.05 : 0.2;
  // Punto del canto exterior a `radio` de la esquina superior.
  const esquina = new THREE.Vector2(recorte ? xExterior(yTope) : G, yTope);
  const largo = Math.hypot(B - esquina.x, yTope);
  const sobreCanto = new THREE.Vector2(
    esquina.x + ((B - esquina.x) / largo) * radio,
    yTope - (yTope / largo) * radio,
  );
  const x = (v: number) => v * lado;
  const s = new THREE.Shape();
  s.moveTo(x(B), 0);
  s.lineTo(x(B - W), 0);
  s.lineTo(x(G), yInterior);
  if (recorte) {
    s.lineTo(x(G), yTope);
    s.lineTo(x(esquina.x - radio * 0.6), yTope);
    s.quadraticCurveTo(x(esquina.x), esquina.y, x(sobreCanto.x), sobreCanto.y);
  } else {
    s.lineTo(x(G), yTope - radio);
    s.quadraticCurveTo(x(G), yTope, x(sobreCanto.x), sobreCanto.y);
  }
  s.lineTo(x(B), 0);
  return s;
}

function extruir(perfil: THREE.Shape, fondo: number): THREE.BufferGeometry {
  const profundidad = fondo - 2 * BISEL.bevelThickness;
  const geo = new THREE.ExtrudeGeometry(perfil, { ...BISEL, depth: profundidad });
  geo.translate(0, 0, -profundidad / 2);
  return geo;
}

// Centra la geometría en su caja: cada pieza gira sobre sí misma.
function centrar(geo: THREE.BufferGeometry): THREE.Vector3 {
  geo.computeBoundingBox();
  const c = new THREE.Vector3();
  geo.boundingBox!.getCenter(c);
  geo.translate(-c.x, -c.y, -c.z);
  return c;
}

const anchoExterior = (y: number) => 2 * (MEDIDAS.semiluz - (MEDIDAS.semiluz / MEDIDAS.alto) * y);

interface OpcionesPieza {
  desplazar?: THREE.Vector3;
  despiece?: THREE.Vector3;
  rotDespiece?: THREE.Euler;
  sombra?: boolean;
  cantos?: boolean;
  capa?: number;
}

export function crearA(mat: Materiales) {
  const { fondo: D } = MEDIDAS;
  const grupo = new THREE.Group();
  grupo.name = 'ALANT-A';
  const piezas: THREE.Mesh[] = [];
  const lineas: LineSegments2[] = [];

  const agregar = (
    nombre: string,
    geo: THREE.BufferGeometry,
    material: THREE.Material,
    o: OpcionesPieza = {},
  ) => {
    const centro = centrar(geo);
    const malla = new THREE.Mesh(geo, material);
    malla.name = nombre;
    malla.position.copy(centro).add(o.desplazar ?? new THREE.Vector3());
    malla.castShadow = o.sombra ?? true;
    malla.receiveShadow = true;
    const pose: Pose = {
      reposo: malla.position.clone(),
      despiece: o.despiece ?? new THREE.Vector3(),
      rotDespiece: o.rotDespiece ?? new THREE.Euler(),
      capa: o.capa ?? null,
    };
    malla.userData['pose'] = pose;
    if (o.cantos) {
      const borde = new LineSegments2(
        new LineSegmentsGeometry().fromEdgesGeometry(new THREE.EdgesGeometry(geo, 25)),
        mat.canto,
      );
      borde.scale.setScalar(1.004); // apenas por fuera de las caras: sin pelea de profundidad
      malla.add(borde);
      lineas.push(borde);
    }
    grupo.add(malla);
    piezas.push(malla);
    return malla;
  };

  agregar('pata-izquierda', extruir(perfilPata(-1, RECORTE_IZQUIERDA), D), mat.grafito, {
    despiece: new THREE.Vector3(-0.5, 0.06, -0.1),
    rotDespiece: new THREE.Euler(0, 0.14, 0.06),
  });
  agregar('pata-derecha', extruir(perfilPata(1), D), mat.acero, {
    despiece: new THREE.Vector3(0.5, 0.04, -0.2),
    rotDespiece: new THREE.Euler(0, -0.14, -0.05),
  });

  // Línea de luz en la ranura del vértice, a ras del frente: sube hasta el tope de la pata izquierda.
  const largoLuz = 0.72;
  const yLuz = Y_PUNTA - RECORTE_IZQUIERDA + 0.06 - largoLuz / 2;
  agregar('hoja-de-luz', new RoundedBoxGeometry(0.026, largoLuz, 0.03, 2, 0.011), mat.luz, {
    desplazar: new THREE.Vector3(-0.002, yLuz, D / 2 + 0.002),
    despiece: new THREE.Vector3(0, 0.45, 0.25),
    sombra: false,
  });

  // Estantes de vidrio: atraviesan las patas y asoman un poco por delante.
  [0.42, 0.74, 1.12].forEach((y, i) =>
    agregar(
      `estante-${i + 1}`,
      new RoundedBoxGeometry(anchoExterior(y) * 0.8, 0.034, D + 0.08, 4, 0.016),
      mat.vidrio,
      {
        desplazar: new THREE.Vector3(0.02, y, 0.04),
        despiece: new THREE.Vector3(0, (i - 1) * 0.22, 0.75 + i * 0.12),
        rotDespiece: new THREE.Euler(0.04 * (i - 1), 0, 0),
        sombra: false,
        cantos: true,
        capa: i - 1,
      },
    ),
  );

  const fondoBase = 1.15;
  const zocalo = agregar(
    'zocalo',
    new RoundedBoxGeometry(3.4, 0.07, fondoBase, 6, 0.022),
    mat.base,
    {
      desplazar: new THREE.Vector3(0.05, -0.035, 0.08),
      despiece: new THREE.Vector3(0, -0.3, 0),
    },
  );
  zocalo.receiveShadow = false; // el VSM rayaba el canto trasero de la placa
  const linea = new THREE.Mesh(new RoundedBoxGeometry(3.3, 0.014, 0.012, 2, 0.005), mat.luz);
  linea.name = 'zocalo-linea';
  linea.position.set(0, -0.004, fondoBase / 2 + 0.002);
  zocalo.add(linea);

  return { grupo, piezas, lineas };
}
