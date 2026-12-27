shader_type canvas_item;

// Seamless world-space pixel ground for Ash City.
// The pattern is a function of world position, so there are no tile
// rectangles, no hard texture-patch edges and no purple fringe. Plaza,
// roads and every building path blend into grass through a worn dirt band.
// Separate detail entities (pebbles, grass, flowers, props, buildings)
// are still placed above this ground as their own Godot nodes.

uniform vec2 doors[11];

varying vec2 world_pos;

void vertex() {
	world_pos = VERTEX;
}

float hash12(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

float value_noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	float a = hash12(i);
	float b = hash12(i + vec2(1.0, 0.0));
	float c = hash12(i + vec2(0.0, 1.0));
	float d = hash12(i + vec2(1.0, 1.0));
	return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
	float v = 0.0;
	float amp = 0.55;
	for (int i = 0; i < 3; i++) {
		v += value_noise(p) * amp;
		p = p * 2.03 + vec2(17.3, 9.1);
		amp *= 0.5;
	}
	return v;
}

float segment_distance(vec2 p, vec2 a, vec2 b) {
	vec2 pa = p - a;
	vec2 ba = b - a;
	float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
	return length(pa - ba * h);
}

vec3 grass_color(vec2 p) {
	float broad = fbm(p * 0.006);
	float fine = value_noise(p * 0.045 + 31.0);
	vec3 deep = vec3(0.105, 0.155, 0.085);
	vec3 mid = vec3(0.175, 0.255, 0.125);
	vec3 lit = vec3(0.285, 0.385, 0.175);
	vec3 col = mix(deep, mid, smoothstep(0.25, 0.72, broad));
	col = mix(col, lit, smoothstep(0.58, 0.92, fine) * 0.55);
	// Dry ash-earth patches worn into the grass.
	float ash_patch = smoothstep(0.60, 0.88, value_noise(p * 0.009 + 73.0));
	col = mix(col, vec3(0.32, 0.27, 0.20), ash_patch * 0.42);
	// Individual pixel blades and pale tips, snapped to the pixel grid.
	vec2 cell = floor(p / 6.0);
	float blade = hash12(cell);
	if (blade > 0.86) {
		col = mix(col, vec3(0.42, 0.58, 0.24), 0.72);
	} else if (blade < 0.07) {
		col *= 0.72;
	}
	float tip = hash12(floor(p / 3.0) + 91.0);
	if (tip > 0.965) {
		col = mix(col, vec3(0.62, 0.72, 0.38), 0.65);
	}
	return col;
}

vec3 cobble_color(vec2 p) {
	// Irregular rounded setts, not brick courses: boundaries wander with
	// noise, every stone is shaded as a worn dome and joints vary.
	vec2 q = p + vec2(value_noise(p * 0.018 + 5.0) - 0.5, value_noise(p * 0.018 + 29.0) - 0.5) * 13.0;
	float row_h = 25.0;
	float col_w = 39.0;
	float row = floor(q.y / row_h);
	float offset = mod(row, 2.0) * col_w * 0.5 + hash12(vec2(row, 7.0)) * 9.0;
	vec2 cell = vec2(floor((q.x + offset) / col_w), row);
	vec2 local = vec2(mod(q.x + offset, col_w), mod(q.y, row_h));
	float shade = hash12(cell * 1.37 + 4.0);
	vec3 stone = mix(vec3(0.265, 0.26, 0.285), vec3(0.415, 0.395, 0.39), shade);
	stone = mix(stone, vec3(0.37, 0.325, 0.265), hash12(cell + 19.0) * 0.42);
	// Domed worn top: bright centre, dark rounded rim.
	vec2 dome = (local - vec2(col_w, row_h) * 0.5) / (vec2(col_w, row_h) * 0.5);
	float rim = length(dome);
	stone *= 1.10 - smoothstep(0.35, 1.02, rim) * 0.38;
	if (local.y > 3.0 && local.y < 6.0 && rim < 0.85) {
		stone *= 1.10;
	}
	float speck = hash12(floor(p / 3.0) + cell);
	stone *= 0.91 + speck * 0.18;
	float joint_w = 2.0 + hash12(cell + 31.0) * 2.0;
	if (local.x < joint_w || local.y < joint_w || rim > 0.99) {
		vec3 joint = vec3(0.125, 0.115, 0.10);
		float moss = step(0.76, hash12(cell + 47.0));
		joint = mix(joint, vec3(0.17, 0.31, 0.14), moss * 0.72);
		stone = joint;
	}
	float crack = step(0.94, hash12(cell + 63.0))
		* step(abs(local.x - local.y * 1.35 - 5.0), 2.0);
	stone = mix(stone, vec3(0.10, 0.09, 0.085), crack * 0.8);
	return stone;
}

void fragment() {
	// Three-world-unit pixels: sharp pixel art without tile seams.
	vec2 p = floor(world_pos / 3.0) * 3.0;

	// Signed distance to every paved surface. Negative means paved.
	float plaza_d = length(p * vec2(1.0, 1.0 / 0.62)) - 455.0;
	float road_d = min(abs(p.x), abs(p.y)) - 108.0;
	float paved_d = min(plaza_d, road_d);
	for (int i = 0; i < 11; i++) {
		vec2 door = doors[i];
		float door_len = max(length(door), 1.0);
		vec2 start = door / door_len * (door_len < 520.0 ? 300.0 : 430.0);
		paved_d = min(paved_d, segment_distance(p, start, door) - 58.0);
	}
	// Organic worn edge instead of a geometric rectangle or hard circle.
	paved_d += (value_noise(p * 0.011 + 12.0) - 0.5) * 78.0;
	float paved = 1.0 - smoothstep(-34.0, 48.0, paved_d);
	float dirt_band = smoothstep(95.0, 8.0, abs(paved_d - 18.0));

	vec3 col = grass_color(p);
	col = mix(col, vec3(0.34, 0.285, 0.205), dirt_band * 0.58);
	if (paved > 0.003) {
		col = mix(col, cobble_color(p), paved);
	}

	// Plaza rings drawn in the same seamless ground.
	float ring_r = length(p * vec2(1.0, 1.0 / 0.62));
	float ring = 0.0;
	ring = max(ring, 1.0 - smoothstep(2.0, 5.0, abs(ring_r - 300.0)));
	ring = max(ring, 1.0 - smoothstep(2.0, 5.0, abs(ring_r - 395.0)));
	ring = max(ring, 1.0 - smoothstep(2.0, 5.0, abs(ring_r - 455.0)));
	col = mix(col, vec3(0.55, 0.42, 0.22), ring * 0.55 * paved);

	// Stream in the south-east, feathered into the grass and animated.
	vec2 sp = p - vec2(1390.0, 925.0);
	float ca = cos(-0.16);
	float sa = sin(-0.16);
	vec2 rp = vec2(sp.x * ca - sp.y * sa, sp.x * sa + sp.y * ca);
	vec2 box_d = abs(rp) - vec2(360.0, 150.0);
	float stream_d = length(max(box_d, 0.0)) + min(max(box_d.x, box_d.y), 0.0);
	stream_d += (value_noise(p * 0.014 + 55.0) - 0.5) * 55.0;
	float stream = 1.0 - smoothstep(-28.0, 42.0, stream_d);
	float wave = sin(p.x * 0.055 + p.y * 0.11 + TIME * 2.2) * 0.5 + 0.5;
	vec3 water = mix(vec3(0.045, 0.30, 0.42), vec3(0.14, 0.62, 0.72), wave * 0.55);
	float sparkle = step(0.982, hash12(floor(p / 6.0) + floor(TIME * 2.0)));
	water = mix(water, vec3(0.85, 0.98, 1.0), sparkle * 0.8);
	col = mix(col, vec3(0.30, 0.26, 0.18), smoothstep(70.0, 5.0, abs(stream_d - 12.0)) * 0.5);
	col = mix(col, water, stream);

	// Gentle large-scale light variation so the city never reads flat.
	col *= 0.94 + value_noise(p * 0.0035 + 101.0) * 0.12;
	COLOR = vec4(col, 1.0);
}
