# AR Educational Platform

A production-quality browser-based Augmented Reality educational platform for schools. It uses AprilTags for tracking physical objects and overlays realistic 3D models using Three.js and WebXR.

## Architecture

The application is built with a modular, content-driven architecture:
- **Tracking Layer**: Uses WebAssembly for high-performance AprilTag detection.
- **Rendering Layer**: Managed by Three.js with an event-driven anchor system.
- **Content Layer**: Lessons are implemented as plugins, allowing new educational content to be added without modifying the core engine.
- **UI Layer**: HTML/CSS overlays for crisp text and instructions.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production (GitHub Pages compatible):
   ```bash
   npm run build
   ```

## Adding a New Lesson

1. Place your 3D model (GLTF/GLB) in `public/models/`.
2. Create a new plugin in `src/content/lessons/your-lesson.js`.
3. Implement the `ILesson` interface.
4. The engine will automatically load and bind your lesson at runtime.
