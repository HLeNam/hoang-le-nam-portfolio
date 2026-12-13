
  precision highp float;
  uniform vec2 resolution;
  uniform float time;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for(int i = 0; i < 5; i++) {
      value += amplitude * noise(p * frequency);
      frequency *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec2 p = (uv - 0.5) * 2.0;
    p.x *= resolution.x / resolution.y;

    float wave1 = sin(p.x * 2.0 + time * 0.5) * 0.3;
    float wave2 = sin(p.x * 1.5 - p.y * 0.8 + time * 0.4) * 0.2;
    float wave3 = sin(p.x * 3.0 + p.y * 1.5 + time * 0.6) * 0.15;
    float waves = wave1 + wave2 + wave3;
    waves += fbm(p * 2.0 + vec2(time * 0.1, 0.0)) * 0.2;

    float h = waves * 0.5 + 0.5;

    // Blue palette
    vec3 color1 = vec3(0.18, 0.35, 0.65);   // medium blue
    vec3 color2 = vec3(0.30, 0.52, 0.82);   // bright blue
    vec3 color3 = vec3(0.50, 0.70, 0.92);   // light blue
    vec3 color4 = vec3(0.68, 0.82, 0.96);   // pale sky blue

    vec3 color;
    if (h < 0.33) {
      color = mix(color1, color2, h * 3.0);
    } else if (h < 0.66) {
      color = mix(color2, color3, (h - 0.33) * 3.0);
    } else {
      color = mix(color3, color4, (h - 0.66) * 3.0);
    }

    // Shimmer
    float shimmer = fbm(p * 6.0 + vec2(time * 0.3, time * 0.2));
    shimmer = pow(shimmer, 2.0) * 0.3;
    color += vec3(shimmer);

    // Depth gradient - lighter toward top
    color = mix(color, color1 * 0.8, (1.0 - uv.y) * 0.4);

    // Vignette
    float dist = length(uv - 0.5);
    color *= 1.0 - dist * 0.3;

    gl_FragColor = vec4(color, 1.0);
  }
