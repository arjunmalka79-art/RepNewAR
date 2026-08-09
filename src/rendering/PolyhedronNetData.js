/**
 * PolyhedronNetData.js - Kinematic Data Structures & Tree Specifications
 *
 * Provides exact mathematical definitions for edge-face kinematic trees
 * (pivot origins, rotation axes, face geometries, and maximum fold angles)
 * used by UnfoldableMeshController.
 */

/**
 * @typedef {Object} PivotEdge
 * @property {[number, number, number]} pivotPoint - Local 3D pivot origin point on the shared edge [x, y, z]
 * @property {[number, number, number]} axis - Unit direction vector of rotation axis [ux, uy, uz]
 * @property {number} direction - Rotation direction multiplier (+1 or -1)
 * @property {number} maxAngle - Maximum fold angle in radians (e.g. Math.PI / 2)
 */

/**
 * @typedef {Object} FaceNode
 * @property {string} id - Unique identifier for the face node
 * @property {PivotEdge|null} hingeEdge - Hinge edge connecting this node to parent (null for root)
 * @property {FaceNode[]} children - Sub-faces attached to edges of this face
 */

/**
 * @typedef {Object} PolyhedronNetData
 * @property {string} name - Human readable polyhedron name
 * @property {number} unitSize - Scale factor in metres
 * @property {Object} euler - Euler characteristic components { F, V, E }
 * @property {FaceNode} rootFace - Root node of the kinematic tree
 */

/**
 * Kinematic tree configuration for a standard Unit Cube (6 square faces).
 * Root face: Bottom (-Y) base face.
 * Children: Front (+Z), Back (-Z), Left (-X), Right (+X).
 * Sub-child: Top lid (+Y) attached to Right face.
 */
export const CubeNetConfig = {
    name: 'Cube',
    unitSize: 0.1,
    euler: { F: 6, V: 8, E: 12 },
    rootFace: {
        id: 'bottom_base',
        hingeEdge: null,
        faceOffset: [0, 0, 0],
        children: [
            {
                id: 'front_face',
                hingeEdge: { pivotPoint: [0, 0, 0.05], axis: [1, 0, 0], direction: 1, maxAngle: Math.PI / 2 },
                faceOffset: [0, 0, 0.05],
                children: []
            },
            {
                id: 'back_face',
                hingeEdge: { pivotPoint: [0, 0, -0.05], axis: [1, 0, 0], direction: -1, maxAngle: Math.PI / 2 },
                faceOffset: [0, 0, -0.05],
                children: []
            },
            {
                id: 'left_face',
                hingeEdge: { pivotPoint: [-0.05, 0, 0], axis: [0, 0, 1], direction: 1, maxAngle: Math.PI / 2 },
                faceOffset: [-0.05, 0, 0],
                children: []
            },
            {
                id: 'right_face',
                hingeEdge: { pivotPoint: [0.05, 0, 0], axis: [0, 0, 1], direction: -1, maxAngle: Math.PI / 2 },
                faceOffset: [0.05, 0, 0],
                children: [
                    {
                        id: 'top_lid_face',
                        hingeEdge: { pivotPoint: [0.1, 0, 0], axis: [0, 0, 1], direction: -1, maxAngle: Math.PI / 2 },
                        faceOffset: [0.05, 0, 0],
                        children: []
                    }
                ]
            }
        ]
    }
};

/**
 * Kinematic tree configuration for a Square Pyramid (1 base + 4 triangular faces).
 */
export const SquarePyramidNetConfig = {
    name: 'Square Pyramid',
    unitSize: 0.1,
    euler: { F: 5, V: 5, E: 8 },
    rootFace: {
        id: 'square_base',
        hingeEdge: null,
        faceOffset: [0, 0, 0],
        children: [
            {
                id: 'tri_front',
                hingeEdge: { pivotPoint: [0, 0, 0.05], axis: [1, 0, 0], direction: 1, maxAngle: 1.15 },
                faceOffset: [0, 0, 0.055],
                children: []
            },
            {
                id: 'tri_back',
                hingeEdge: { pivotPoint: [0, 0, -0.05], axis: [1, 0, 0], direction: -1, maxAngle: 1.15 },
                faceOffset: [0, 0, -0.055],
                children: []
            },
            {
                id: 'tri_left',
                hingeEdge: { pivotPoint: [-0.05, 0, 0], axis: [0, 0, 1], direction: 1, maxAngle: 1.15 },
                faceOffset: [-0.055, 0, 0],
                children: []
            },
            {
                id: 'tri_right',
                hingeEdge: { pivotPoint: [0.05, 0, 0], axis: [0, 0, 1], direction: -1, maxAngle: 1.15 },
                faceOffset: [0.055, 0, 0],
                children: []
            }
        ]
    }
};

/**
 * Kinematic tree configuration for a Tetrahedron (4 equilateral triangular faces).
 */
export const TetrahedronNetConfig = {
    name: 'Tetrahedron',
    unitSize: 0.1,
    euler: { F: 4, V: 4, E: 6 },
    rootFace: {
        id: 'tri_base',
        hingeEdge: null,
        faceOffset: [0, 0, 0],
        children: [
            {
                id: 'side_1',
                hingeEdge: { pivotPoint: [0, 0, 0.035], axis: [1, 0, 0], direction: 1, maxAngle: 1.23 },
                faceOffset: [0, 0, 0.05],
                children: []
            },
            {
                id: 'side_2',
                hingeEdge: { pivotPoint: [-0.03, 0, -0.0175], axis: [-0.5, 0, 0.866], direction: 1, maxAngle: 1.23 },
                faceOffset: [-0.025, 0, -0.043],
                children: []
            },
            {
                id: 'side_3',
                hingeEdge: { pivotPoint: [0.03, 0, -0.0175], axis: [0.5, 0, 0.866], direction: -1, maxAngle: 1.23 },
                faceOffset: [0.025, 0, -0.043],
                children: []
            }
        ]
    }
};
