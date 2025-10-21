import * as THREE from 'three';

// --- Global variable for GIF animation duration in milliseconds ---
const GIF_ANIMATION_DURATION = 4500; // 4.5 seconds.

// --- Welcome Screen Logic ---
function initWelcomeScreen() {
    const welcomeOverlay = document.getElementById('welcome-overlay');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
        canvas: document.querySelector('#welcome-canvas'),
        antialias: true,
        alpha: true
    });

    // Limit pixel ratio for performance
    renderer.setPixelRatio( Math.min(window.devicePixelRatio, 1.5) );
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.z = 0.1;

    // --- Galaxy Vortex ---
    let galaxyVortex = null;
    const createGalaxyVortex = () => {
        const parameters = {
            count: 40000, // Slightly reduced count
            size: 0.008,  // Slightly smaller size
            radius: 5,
            branches: 5,
            spin: 1,
            colorInside: '#ff6161',
            colorOutside: '#61ffff'
        };
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(parameters.count * 3);
        const colors = new Float32Array(parameters.count * 3);
        const colorInside = new THREE.Color(parameters.colorInside);
        const colorOutside = new THREE.Color(parameters.colorOutside);

        for (let i = 0; i < parameters.count; i++) {
            const i3 = i * 3;
            const radius = Math.random() * parameters.radius;
            const spinAngle = radius * parameters.spin;
            const branchAngle = ((i % parameters.branches) / parameters.branches) * Math.PI * 2;
            positions[i3] = Math.cos(branchAngle + spinAngle) * radius * (Math.random() * 0.5 + 0.5);
            positions[i3 + 1] = Math.sin(branchAngle + spinAngle) * radius * (Math.random() * 0.5 + 0.5);
            positions[i3 + 2] = (Math.random() - 0.5) * 40;
            const mixedColor = colorInside.clone();
            mixedColor.lerp(colorOutside, radius / parameters.radius);
            colors[i3] = mixedColor.r;
            colors[i3 + 1] = mixedColor.g;
            colors[i3 + 2] = mixedColor.b;
        }
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const material = new THREE.PointsMaterial({
            size: parameters.size,
            sizeAttenuation: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            vertexColors: true,
            transparent: true,
            opacity: 0.6
        });
        galaxyVortex = new THREE.Points(geometry, material);
        // Removed duplicate assignment: galaxyVortex = new THREE.Points(geometry, material);
        galaxyVortex.position.z = -20;
        scene.add(galaxyVortex);
    };
    createGalaxyVortex();

    // Starfield
    const starVertices = [];
    const starCountWelcome = 8000; // Slightly reduced
    for (let i = 0; i < starCountWelcome; i++) { // Use specific variable name
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random()) * 2000;
        starVertices.push(x, y, z);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.3,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.5
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    const clock = new THREE.Clock();
    function animateWelcome() {
        const delta = clock.getDelta();
        starGeometry.attributes.position.array.forEach((_, i) => {
            if (i % 3 === 2) {
                starGeometry.attributes.position.array[i] -= 20 * delta;
                if (starGeometry.attributes.position.array[i] < -100) {
                    starGeometry.attributes.position.array[i] = 1000;
                }
            }
        });
        starGeometry.attributes.position.needsUpdate = true;

        if (galaxyVortex) {
            galaxyVortex.rotation.z -= 0.002;
        }

        requestAnimationFrame(animateWelcome);
        renderer.render(scene, camera);
    }
    animateWelcome();

    const WELCOME_DURATION = 3500;
    setTimeout(() => {
        welcomeOverlay.classList.add('hidden');
        document.getElementById('portfolio-content').classList.add('visible');
    }, WELCOME_DURATION);
}


// --- Main Portfolio 3D Scene ---
function initPortfolioScene() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
        canvas: document.querySelector('#bg-canvas'),
        antialias: true,
        alpha: true
    });
    // Limit pixel ratio for performance
    renderer.setPixelRatio( Math.min(window.devicePixelRatio, 1.5) );
    renderer.setSize(window.innerWidth, window.innerHeight);

    const celestialObjects = new THREE.Group();
    scene.add(celestialObjects);

    // --- Animated Galaxy Background ---
    let galaxy = null;
    const galaxyParameters = {
        count: 80000, // Reduced count
        size: 0.02,
        radius: 80,
        branches: 5,
        spin: 1.5,
        randomness: 0.4,
        randomnessPower: 3,
        insideColor: '#ff6161',
        outsideColor: '#61ffff'
    };
    const generateGalaxy = () => {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(galaxyParameters.count * 3);
        const colors = new Float32Array(galaxyParameters.count * 3);
        const colorInside = new THREE.Color(galaxyParameters.insideColor);
        const colorOutside = new THREE.Color(galaxyParameters.outsideColor);
        for (let i = 0; i < galaxyParameters.count; i++) {
            const i3 = i * 3;
            const radius = Math.random() * galaxyParameters.radius;
            const spinAngle = radius * galaxyParameters.spin;
            const branchAngle = ((i % galaxyParameters.branches) / galaxyParameters.branches) * Math.PI * 2;
            const randomX = Math.pow(Math.random(), galaxyParameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * galaxyParameters.randomness * radius;
            const randomY = Math.pow(Math.random(), galaxyParameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * galaxyParameters.randomness * radius * 0.2;
            const randomZ = Math.pow(Math.random(), galaxyParameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * galaxyParameters.randomness * radius;
            positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
            positions[i3 + 1] = randomY;
            positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;
            const mixedColor = colorInside.clone();
            mixedColor.lerp(colorOutside, radius / galaxyParameters.radius);
            colors[i3] = mixedColor.r; colors[i3 + 1] = mixedColor.g; colors[i3 + 2] = mixedColor.b;
        }
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const material = new THREE.PointsMaterial({ size: galaxyParameters.size, sizeAttenuation: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true });
        galaxy = new THREE.Points(geometry, material);
        scene.add(galaxy);
    };
    generateGalaxy();

    // --- Generate Nebula Cloud ---
    let nebula = null;
    const generateNebula = () => {
        const nebulaGeometry = new THREE.BufferGeometry();
        const nebulaCount = 15000; // Reduced count
        const nebulaPositions = new Float32Array(nebulaCount * 3);
        const nebulaColors = new Float32Array(nebulaCount * 3);
        const color1 = new THREE.Color('#ff00ff');
        const color2 = new THREE.Color('#00ffff');
        for (let i = 0; i < nebulaCount; i++) {
            const i3 = i * 3;
            const radius = 50 + Math.random() * 100;
            const randomX = (Math.random() - 0.5) * radius * 2;
            const randomY = (Math.random() - 0.5) * 50;
            const randomZ = (Math.random() - 0.5) * radius * 2;
            nebulaPositions[i3] = randomX;
            nebulaPositions[i3 + 1] = randomY;
            nebulaPositions[i3 + 2] = randomZ;
            const mixedColor = color1.clone();
            mixedColor.lerp(color2, Math.random());
            nebulaColors[i3] = mixedColor.r;
            nebulaColors[i3 + 1] = mixedColor.g;
            nebulaColors[i3 + 2] = mixedColor.b;
        }
        nebulaGeometry.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));
        nebulaGeometry.setAttribute('color', new THREE.BufferAttribute(nebulaColors, 3));
        const nebulaMaterial = new THREE.PointsMaterial({
            size: 0.1,
            sizeAttenuation: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            vertexColors: true,
            transparent: true,
            opacity: 0.5
        });
        nebula = new THREE.Points(nebulaGeometry, nebulaMaterial);
        scene.add(nebula);
    };
    generateNebula();

    // Starfield
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 4000; // Reduced count
    const posArray = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) { posArray[i] = (Math.random() - 0.5) * 1500; }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const starMaterial = new THREE.PointsMaterial({ size: 0.75, color: 0xffffff, transparent: true, opacity: 0.8 });
    const starMesh = new THREE.Points(starGeometry, starMaterial);
    scene.add(starMesh);

    // --- Sun (Home) ---
    const sunGeometry = new THREE.IcosahedronGeometry(10, 3);
    const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffddaa, wireframe: true });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    sun.name = 'sun';
    const sunCore = new THREE.Mesh(new THREE.IcosahedronGeometry(9.8, 3), new THREE.MeshBasicMaterial({ color: 0xffaa00, transparent: true, opacity: 0.2 })); // Fixed color hex
    sun.add(sunCore);
    celestialObjects.add(sun);

    // --- Text Label Helper Function ---
    function createTextLabel(text, fontSize = 36) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        const font = `bold ${fontSize * 1.5}px Inter, sans-serif`;
        context.font = font;
        const textWidth = context.measureText(text).width;
        canvas.width = textWidth + 20;
        canvas.height = (fontSize * 1.5) + 10;
        context.font = font;
        context.fillStyle = 'rgba(255, 255, 255, 0.9)';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(text, canvas.width / 2, canvas.height / 2);
        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(spriteMaterial);
        sprite.scale.set(canvas.width / 12, canvas.height / 12, 1.0);
        return sprite;
    }

    // --- Custom Symbolic Geometries ---
    function createDualMesh(geometry, material) {
        const group = new THREE.Group();
        const wireframeMaterial = new THREE.MeshBasicMaterial({ color: material.color, wireframe: true, transparent: true, opacity: 0.5 });
        const solidCore = new THREE.Mesh(geometry, material);
        solidCore.scale.set(0.95, 0.95, 0.95);
        const wireframe = new THREE.Mesh(geometry, wireframeMaterial);
        group.add(solidCore);
        group.add(wireframe);
        return group;
    }
    const symbolicMeshes = {};
    const materialProps = { shininess: 90 };
    symbolicMeshes.about = createDualMesh(new THREE.BoxGeometry(5, 6.5, 0.4), new THREE.MeshPhongMaterial({ ...materialProps, color: 0x87ceeb }));
    const skillsGroup = new THREE.Group();
    const gear1 = createDualMesh(new THREE.TorusGeometry(2.5, 0.5, 8, 20), new THREE.MeshPhongMaterial({ ...materialProps, color: 0x98ff98 }));
    gear1.rotation.x = Math.PI / 2;
    const gear2 = createDualMesh(new THREE.TorusGeometry(1.5, 0.5, 8, 16), new THREE.MeshPhongMaterial({ ...materialProps, color: 0x98ff98 }));
    gear2.position.set(2.5, 0, 0);
    gear2.rotation.set(Math.PI / 2, 0, 0.2);
    skillsGroup.add(gear1, gear2);
    symbolicMeshes.skills = skillsGroup;
    const expGroup = new THREE.Group();
    const caseMesh = createDualMesh(new THREE.BoxGeometry(6, 4.2, 1.8), new THREE.MeshPhongMaterial({ ...materialProps, color: 0xf0e68c }));
    const handleMesh = createDualMesh(new THREE.TorusGeometry(1, 0.25, 16, 100, Math.PI), new THREE.MeshPhongMaterial({ ...materialProps, color: 0xf0e68c }));
    handleMesh.position.y = 2.5;
    handleMesh.rotation.z = Math.PI;
    expGroup.add(caseMesh, handleMesh);
    symbolicMeshes.experience = expGroup;
    const achGroup = new THREE.Group();
    const cupMesh = createDualMesh(new THREE.CylinderGeometry(2.5, 1.8, 3.2, 32), new THREE.MeshPhongMaterial({ ...materialProps, color: 0xffac54 }));
    cupMesh.position.y = 1.2;
    const baseMesh = createDualMesh(new THREE.CylinderGeometry(1.8, 1.8, 0.6, 32), new THREE.MeshPhongMaterial({ ...materialProps, color: 0xffac54 }));
    baseMesh.position.y = -2.2;
    achGroup.add(cupMesh, baseMesh);
    symbolicMeshes.achievements = achGroup;
    const projGroup = new THREE.Group();
    const folderMaterial = new THREE.MeshPhongMaterial({ ...materialProps, color: 0xffb347 });
    const folderBack = createDualMesh(new THREE.BoxGeometry(6, 4.8, 0.4), folderMaterial);
    const folderFront = createDualMesh(new THREE.BoxGeometry(6, 4.2, 0.4), folderMaterial);
    folderFront.position.set(0, -0.3, 0.3);
    const folderTab = createDualMesh(new THREE.BoxGeometry(1.8, 0.6, 0.4), folderMaterial);
    folderTab.position.set(-2.1, 2.6, 0);
    projGroup.add(folderBack, folderFront, folderTab);
    symbolicMeshes.projects = projGroup;
    const contactGroup = new THREE.Group();
    const contactMaterial = new THREE.MeshPhongMaterial({ ...materialProps, color: 0xff6961 });
    const bodyMesh = createDualMesh(new THREE.BoxGeometry(6, 4.2, 0.4), contactMaterial);
    const flapShape = new THREE.Shape();
    flapShape.moveTo(-3, 2.1); flapShape.lineTo(3, 2.1); flapShape.lineTo(0, 0.4); flapShape.lineTo(-3, 2.1);
    const flapMesh = createDualMesh(new THREE.ShapeGeometry(flapShape), contactMaterial);
    flapMesh.position.set(0, 0, 0.2);
    flapMesh.rotation.x = -Math.PI / 12;
    contactGroup.add(bodyMesh, flapMesh);
    symbolicMeshes.contact = contactGroup;

    // --- Planets ---
    const planetsData = [
        { name: 'about', mesh: symbolicMeshes.about, distance: 30, speed: 0.001, offset: 1, labelY: -5.5 },
        { name: 'skills', mesh: symbolicMeshes.skills, distance: 45, speed: 0.0008, offset: -2, labelY: -4.5 },
        { name: 'experience', mesh: symbolicMeshes.experience, distance: 60, speed: 0.0007, offset: 2.5, labelY: -5 },
        { name: 'achievements', mesh: symbolicMeshes.achievements, distance: 75, speed: 0.00065, offset: -0.5, labelY: -5.2 },
        { name: 'projects', mesh: symbolicMeshes.projects, distance: 90, speed: 0.0006, offset: 0.5, labelY: -5 },
        { name: 'contact', mesh: symbolicMeshes.contact, distance: 105, speed: 0.0004, offset: -1.5, labelY: -4.5 },
    ];
    const planets = new Map();
    planetsData.forEach(data => {
        const planetGroup = new THREE.Group();
        const planet = data.mesh;
        planet.name = data.name;
        planet.position.x = data.distance;
        const label = createTextLabel(data.name.charAt(0).toUpperCase() + data.name.slice(1));
        label.position.set(data.distance, data.labelY, 0.5);
        planetGroup.add(planet);
        planetGroup.add(label);
        const ringGeometry = new THREE.RingGeometry(data.distance - 0.1, data.distance + 0.1, 128);
        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.1 });
        const orbitRing = new THREE.Mesh(ringGeometry, ringMaterial);
        orbitRing.rotation.x = -Math.PI / 2;
        celestialObjects.add(orbitRing);
        celestialObjects.add(planetGroup);
        planets.set(data.name, { mesh: planet, group: planetGroup, data });
    });

    // --- Create Warp Drive Particles ---
    let warpParticles = null;
    const createWarpParticles = () => {
        const particleCount = 4000; // Reduced count

        const positions = new Float32Array(particleCount * 3);
        const randomSpeeds = new Float32Array(particleCount);
        const warpGeometry = new THREE.BufferGeometry();

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            const radius = 100 + Math.random() * 200;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i3 + 2] = radius * Math.cos(phi);
            randomSpeeds[i] = 0.1 + Math.random() * 2.5;
        }
        warpGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        warpGeometry.setAttribute('randomSpeed', new THREE.BufferAttribute(randomSpeeds, 1));

        const warpMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.2,
            blending: THREE.AdditiveBlending,
            transparent: true,
            opacity: 0.7
        });
        warpParticles = new THREE.Points(warpGeometry, warpMaterial);
        scene.add(warpParticles);
    };
    createWarpParticles();

    // --- Lighting & Controls ---
    const pointLight = new THREE.PointLight(0xffffff, 2, 300);
    scene.add(pointLight);
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const mouse = new THREE.Vector2();
    window.addEventListener('mousemove', (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // --- Navigation Logic ---
    let currentAnimationTimeout = null;
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    let currentTarget = sun;
    let isAnimating = false;
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (isAnimating) return;
            const targetName = e.target.dataset.target;
            const targetObject = targetName === 'sun' ? sun : planets.get(targetName)?.mesh;
            if (targetObject) {
                navLinks.forEach(l => l.classList.remove('active'));
                e.target.classList.add('active');
                navigateTo(targetObject);
            }
        });
    });

    function navigateTo(target) {
        isAnimating = true;
        currentTarget = target;
        if (currentAnimationTimeout) {
            clearTimeout(currentAnimationTimeout);
        }
        contentSections.forEach(s => {
            s.classList.remove('visible');
            const animatedAvatar = s.querySelector('.card-avatar-pic-animated');
            const staticAvatar = s.querySelector('.card-avatar-pic-static');
            if (animatedAvatar) {
                animatedAvatar.classList.remove('visible');
                animatedAvatar.src = ''; // Stop potential loading/playing
            }
            if (staticAvatar) {
                staticAvatar.classList.remove('visible');
            }
        });
    }

    // --- Animation Loop ---
    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();
        sun.rotation.y += 0.001;
        sun.rotation.x += 0.001;
        planets.forEach(p => {
            p.group.rotation.y = elapsedTime * p.data.speed + p.data.offset;
            p.mesh.rotation.y += 0.005;
            p.mesh.rotation.x += 0.002;
        });

        if (galaxy) { galaxy.rotation.y = elapsedTime * 0.02; }
        if (nebula) { nebula.rotation.y = elapsedTime * 0.01; }

        // Animate warp particles
        if (warpParticles) {
            const positions = warpParticles.geometry.attributes.position.array;
            const speeds = warpParticles.geometry.attributes.randomSpeed.array;
            for (let i = 0; i < speeds.length; i++) {
                const i3 = i * 3;
                const speed = speeds[i] * 0.1;
                positions[i3] *= (1 - speed * 0.01);
                positions[i3 + 1] *= (1 - speed * 0.01);
                positions[i3 + 2] *= (1 - speed * 0.01);
                const distance = Math.sqrt(positions[i3]**2 + positions[i3+1]**2 + positions[i3+2]**2);
                if (distance < 20) {
                    const radius = 100 + Math.random() * 200;
                    const theta = Math.random() * Math.PI * 2;
                    const phi = Math.acos((Math.random() * 2) - 1);
                    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
                    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
                    positions[i3 + 2] = radius * Math.cos(phi);
                }
            }
            warpParticles.geometry.attributes.position.needsUpdate = true;
        }

        starMesh.rotation.y = mouse.x * 0.05;
        starMesh.rotation.x = mouse.y * 0.05;

        const targetPosition = new THREE.Vector3();
        currentTarget.getWorldPosition(targetPosition);

        const cameraOffset = currentTarget.name === 'sun' ? 40 : 25;
        const desiredPosition = targetPosition.clone().add(new THREE.Vector3(0, 1, cameraOffset));

        // Use a faster lerp factor for smoother camera movement
        camera.position.lerp(desiredPosition, 0.05);

        const lookAtPos = targetPosition.clone().add(new THREE.Vector3(0, -1, 0));
        camera.lookAt(lookAtPos);

        // Check if camera has arrived
        if (camera.position.distanceTo(desiredPosition) < 2.5) { // Looser arrival check
            if (isAnimating) {
                isAnimating = false; // Stop trying to animate once arrived
                const contentId = `${currentTarget.name}-content`;
                const section = document.getElementById(contentId);
                if (section) {
                    section.classList.add('visible');

                    const animatedAvatar = section.querySelector('.card-avatar-pic-animated');
                    const staticAvatar = section.querySelector('.card-avatar-pic-static');

                    if (animatedAvatar && staticAvatar && animatedAvatar.dataset.src) {
                        animatedAvatar.src = animatedAvatar.dataset.src + '?t=' + new Date().getTime();
                        animatedAvatar.classList.add('visible');

                        currentAnimationTimeout = setTimeout(() => {
                            animatedAvatar.classList.remove('visible');
                            // Wait for fade out before showing static
                            setTimeout(() => {
                                if (staticAvatar) { // Check if staticAvatar exists before adding class
                                     staticAvatar.classList.add('visible');
                                }
                            }, 500); // Match CSS transition time
                        }, GIF_ANIMATION_DURATION);

                    } else if (staticAvatar) {
                        // Directly show static if no animation
                         staticAvatar.classList.add('visible');
                    }
                }
            }
        }
        renderer.render(scene, camera);
    }

    navigateTo(sun); // Initial navigation
    animate(); // Start the loop
}
// --- Mobile Menu Toggle Logic ---
function setupMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navbar = document.getElementById('main-navbar');
    const navListLinks = document.querySelectorAll('#main-nav-list a'); // Get links inside the menu

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            navbar.classList.toggle('mobile-menu-open');
            // Toggle ARIA attribute for accessibility
            const isOpen = navbar.classList.contains('mobile-menu-open');
            menuToggle.setAttribute('aria-expanded', isOpen);
            menuToggle.classList.toggle('open', isOpen); // Add 'open' class for icon animation
        });

        // Add listeners to links to close the menu when clicked
        navListLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navbar.classList.contains('mobile-menu-open')) {
                    navbar.classList.remove('mobile-menu-open');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.classList.remove('open');
                }
                // The existing click handler for camera navigation will still run
            });
        });

    } else {
        console.error("Mobile menu toggle button or navbar element not found!");
    }
}

// --- Initialize Everything ---
initPortfolioScene(); // Initialize main scene first
initWelcomeScreen();  // Initialize welcome screen
setupMobileMenu();    // Initialize mobile menu functionality