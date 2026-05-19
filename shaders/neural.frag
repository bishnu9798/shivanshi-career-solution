precision mediump float;
uniform float uTime;
void main() {
  vec3 cyan = vec3(0.333, 0.906, 1.0);
  vec3 blue = vec3(0.133, 0.466, 1.0);
  float pulse = 0.5 + 0.5 * sin(uTime);
  gl_FragColor = vec4(mix(blue, cyan, pulse), 0.72);
}
