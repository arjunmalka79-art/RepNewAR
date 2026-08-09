import { AprilTag36h11Generator } from './AprilTag36h11Generator.js';

export class MarkerGenerator {
    /**
     * Generates a marker SVG.
     * @param {number} tagId - The unique ID for the tag.
     * @returns {string} SVG string for the requested AprilTag 36h11 marker.
     */
    generateSvg(tagId) {
        return AprilTag36h11Generator.generateSvg(tagId);
    }

    /**
     * Triggers a download of the generated SVG marker.
     * @param {number} tagId - The tag ID.
     * @param {string} name - Optional shape name for filename.
     */
    download(tagId, name = 'Marker') {
        const svg = AprilTag36h11Generator.generateSvg(tagId);
        if (!svg) return;
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `AprilTag_36h11_${tagId}_${name}.svg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}
