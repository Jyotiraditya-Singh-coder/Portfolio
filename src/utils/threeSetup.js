import * as THREE from 'three';

if (typeof window !== 'undefined' && !window.THREE) {
  window.THREE = THREE;
}

export default THREE;
