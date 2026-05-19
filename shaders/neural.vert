precision mediump float;
attribute vec3 position;
uniform float uTime;
void main() {
  vec3 p = position;
  p.z += sin((p.x + uTime) * 1.6) * 0.08;
  gl_Position = vec4(p, 1.0);
}
