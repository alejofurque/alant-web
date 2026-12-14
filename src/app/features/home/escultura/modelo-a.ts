/* Escultura «A»: estudio de forma, no isotipo aprobado.
   Una sola pieza de acero satinado con bordes muy redondeados y una barra de vidrio mint que la
   atraviesa. Cada parte es un Mesh con su pose de reposo y su vector de despiece, para que el
   scroll pueda separarla y devolverla a su sitio. Unidades: metros de escena (alto ≈ 2,4). */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

const BISEL = {
  bevelEnabled: true,
  bevelThickness: 0.24,
  bevelSize: 0.2,
  bevelSegments: 16,
  curveSegments: 40,
};

/* Perfil sin bisel: el bisel lo agranda `bevelSize` hacia afuera. */
const PERFIL = {
  alto: 2.32, // vértice exterior antes de redondear
  semibase: 1.28, // medio ancho exterior en el piso
  semiluz: 0.78, // medio ancho del hueco en el piso
  altoHueco: 1.72, // vértice del hueco
  radioVertice: 0.34,
  radioHueco: 0.07,
  fondo: 0.12, // cuerpo; con el bisel la pieza mide 0,6 de fondo
};

export const MEDIDAS = {
  alto: PERFIL.alto + BISEL.bevelSize,
  ancho: 2 * (PERFIL.semibase + BISEL.bevelSize),
  fondo: PERFIL.fondo + 2 * BISEL.bevelThickness,
};

const MINT = new THREE.Color('#97e5b3');

export interface Pose {
  reposo: THREE.Vector3;
  despiece: THREE.Vector3;
  rotDespiece: THREE.Euler;
  capa: number | null;
}

export function crearMateriales() {
  const acero = new THREE.MeshPhysicalMaterial({
    name: 'acero-satinado',
    color: '#d3d8d7',
    metalness: 1,
    // Sin mapas ni anisotropía: las UV del bisel saltan en las uniones y marcaban el vértice.
    roughness: 0.22,
    envMapIntensity: 1.15,
  });
  const vidrio = new THREE.MeshPhysicalMaterial({
    name: 'vidrio-mint',
    color: '#d8f7e3',
    roughness: 0.12,
    transmission: 1,
    thickness: 0.3,
    ior: 1.45,
    attenuationColor: new THREE.Color('#4fbf80'),
    attenuationDistance: 0.35,
    specularIntensity: 0.9,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    emissive: MINT,
    emissiveIntensity: 0.22,
    envMapIntensity: 1,
    transparent: true,
  });
  // Luz por encima de 1: el pase de brillo selectivo la recoge; no la afecta el tono.
  const luz = new THREE.MeshBasicMaterial({
    name: 'luz-mint',
    color: MINT.clone().multiplyScalar(1.4),
    toneMapped: false,
  });
  // Cantos de la barra: líneas con grosor real en píxeles.
  const canto = new LineMaterial({
    color: MINT,
    linewidth: 1.2,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return { acero, vidrio, luz, canto };
}

export type Materiales = ReturnType<typeof crearMateriales>;

/* Λ macizo: patas que se afinan hacia arriba, vértice exterior muy redondeado y hueco en punta. */
function perfilA(): THREE.Shape {
  const { alto: H, semibase: B, semiluz: b, altoHueco: h, radioVertice: R, radioHueco: r } = PERFIL;
  // Punto a distancia `d` del vértice (0, alto) sobre la recta que baja a (base, 0).
  const sobre = (base: number, alto: number, d: number) => {
    const largo = Math.hypot(base, alto);
    return new THREE.Vector2((base / largo) * d, alto - (alto / largo) * d);
  };
  // Vértice exterior: arco circular tangente a las dos patas (una curva más cerrada que el bisel
  // lo pliega sobre sí mismo y marca el vértice).
  const mitad = Math.atan2(B, H);
  const yCentro = H - R / Math.sin(mitad);
  const int = sobre(b, h, r);
  const s = new THREE.Shape();
  s.moveTo(-B, 0);
  s.lineTo(-b, 0);
  s.lineTo(-int.x, int.y);
  s.quadraticCurveTo(0, h, int.x, int.y);
  s.lineTo(b, 0);
  s.lineTo(B, 0);
  // absarc traza solo la recta hasta el arco: un punto repetido ahí rompe el bisel.
  s.absarc(0, yCentro, R, mitad, Math.PI - mitad, false);
  s.lineTo(-B, 0);
  return s;
}

const xHueco = (y: number) => PERFIL.semiluz * (1 - y / PERFIL.altoHueco) - BISEL.bevelSize;

interface OpcionesPieza {
  despiece?: THREE.Vector3;
  rotDespiece?: THREE.Euler;
  sombra?: boolean;
  cantos?: boolean;
}

export function crearA(mat: Materiales) {
  const grupo = new THREE.Group();
  grupo.name = 'ALANT-A';
  const piezas: THREE.Mesh[] = [];
  const lineas: LineSegments2[] = [];

  const agregar = (
    nombre: string,
    geo: THREE.BufferGeometry,
    material: THREE.Material,
    posicion: THREE.Vector3,
    o: OpcionesPieza = {},
  ) => {
    const malla = new THREE.Mesh(geo, material);
    malla.name = nombre;
    malla.position.copy(posicion);
    malla.castShadow = o.sombra ?? true;
    malla.receiveShadow = true;
    const pose: Pose = {
      reposo: posicion.clone(),
      despiece: o.despiece ?? new THREE.Vector3(),
      rotDespiece: o.rotDespiece ?? new THREE.Euler(),
      capa: null,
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

  // Normales suaves en el bisel y el contorno curvo; las esquinas del piso y del hueco quedan vivas.
  const geoA = toCreasedNormals(
    new THREE.ExtrudeGeometry(perfilA(), { ...BISEL, depth: PERFIL.fondo }),
    Math.PI / 6,
  );
  // Apoyada en el piso (el bisel la agranda hacia abajo) y centrada en profundidad.
  geoA.translate(0, BISEL.bevelSize, -PERFIL.fondo / 2);
  agregar('a', geoA, mat.acero, new THREE.Vector3());

  // Barra de vidrio: atraviesa las patas y asoma apenas por delante y por detrás.
  const yBarra = 0.86;
  const anchoBarra = 2 * (xHueco(yBarra - BISEL.bevelSize) + 0.24);
  const fondoBarra = MEDIDAS.fondo + 0.04;
  const barra = agregar(
    'barra',
    new RoundedBoxGeometry(anchoBarra, 0.24, fondoBarra, 4, 0.03),
    mat.vidrio,
    new THREE.Vector3(0, yBarra, 0),
    {
      despiece: new THREE.Vector3(0, 0.12, 0.7),
      rotDespiece: new THREE.Euler(0.08, -0.12, 0),
      sombra: false,
      cantos: true,
    },
  );
  // Núcleo de luz dentro del vidrio: da el brillo mint sin teñir el acero.
  const nucleo = new THREE.Mesh(
    new RoundedBoxGeometry(anchoBarra - 0.2, 0.025, fondoBarra - 0.2, 2, 0.01),
    mat.luz,
  );
  nucleo.name = 'barra-luz';
  barra.add(nucleo);

  return { grupo, piezas, lineas };
}
