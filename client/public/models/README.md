# 3D models

`turtle-default.glb` is the Turtle that `/turtles-3d` shows for every token
without its own file in `composables/useTurtleModels.js`.

- Source file: `turtlesnft_default.glb`, supplied by the project owner, 10,409,700 bytes. It is not in this repository.
- Source SHA-256: `a76dfe1bf69b609ccd737f79f5dad0645724b8d3101fa4c8d7345fef986d1c62`
- Result: 3,707,964 bytes
- Result SHA-256: `1eea2e203df469de18bfa69152c44dc4b37fba96b5cb6e3428471d285a7d0e5e`

Only the textures are compressed. Their dimensions, the meshes and the pose are
unchanged. Normal maps use near-lossless WebP because ordinary WebP blurred the
ribbing on the trousers.

```sh
npx @gltf-transform/cli@4.5.1 dedup turtlesnft_default.glb step1.glb
npx @gltf-transform/cli@4.5.1 webp step1.glb step2.glb --slots "{baseColorTexture,metallicRoughnessTexture}" --quality 92
npx @gltf-transform/cli@4.5.1 webp step2.glb turtle-default.glb --slots normalTexture --near-lossless true --quality 60
```
