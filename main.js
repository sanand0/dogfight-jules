import * as THREE from 'three';

function main() {
	const canvas = document.querySelector('#c');
	const renderer = new THREE.WebGLRenderer({canvas});

	const fov = 75;
	const aspect = 2;  // the canvas default
	const near = 0.1;
	const far = 1000;
	const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
	camera.position.z = 5;

	const scene = new THREE.Scene();
	scene.background = new THREE.Color(0x87CEEB);

	{
		const color = 0xFFFFFF;
		const intensity = 1;
		const light = new THREE.DirectionalLight(color, intensity);
		light.position.set(-1, 2, 4);
		scene.add(light);
	}

	function resizeRendererToDisplaySize(renderer) {
		const canvas = renderer.domElement;
		const width = canvas.clientWidth;
		const height = canvas.clientHeight;
		const needResize = canvas.width !== width || canvas.height !== height;
		if (needResize) {
			renderer.setSize(width, height, false);
		}
		return needResize;
	}

	const jet = new THREE.Group();

	const fuselageMaterial = new THREE.MeshPhongMaterial({color: 0xcccccc});
	const fuselageGeometry = new THREE.CylinderGeometry(0.5, 0.5, 4, 16);
	const fuselage = new THREE.Mesh(fuselageGeometry, fuselageMaterial);
	fuselage.rotation.x = Math.PI / 2;
	jet.add(fuselage);

	const wingMaterial = new THREE.MeshPhongMaterial({color: 0xaaaaaa});
	const wingGeometry = new THREE.BoxGeometry(8, 0.2, 2);
	const wing = new THREE.Mesh(wingGeometry, wingMaterial);
	jet.add(wing);

	const tailMaterial = new THREE.MeshPhongMaterial({color: 0xaaaaaa});
	const tailGeometry = new THREE.BoxGeometry(1, 2, 0.2);
	const tail = new THREE.Mesh(tailGeometry, tailMaterial);
	tail.position.z = -2;
	jet.add(tail);

	scene.add(jet);

	const particleGeometry = new THREE.BufferGeometry();
	const particleMaterial = new THREE.PointsMaterial({
		color: 0xffffff,
		size: 0.1,
		transparent: true,
		opacity: 0.5,
	});
	const particles = new THREE.Points(particleGeometry, particleMaterial);
	scene.add(particles);

	const particleVertices = [];

	const keyState = {};
	window.addEventListener('keydown', (e) => {
		keyState[e.code] = true;
	});
	window.addEventListener('keyup', (e) => {
		keyState[e.code] = false;
	});

	function render() {
		if (resizeRendererToDisplaySize(renderer)) {
			const canvas = renderer.domElement;
			camera.aspect = canvas.clientWidth / canvas.clientHeight;
			camera.updateProjectionMatrix();
		}

		const speed = keyState['Space'] ? 2 : 1;
		if (keyState['ArrowUp']) {
			jet.rotation.x -= 0.01 * speed;
		}
		if (keyState['ArrowDown']) {
			jet.rotation.x += 0.01 * speed;
		}
		if (keyState['ArrowLeft']) {
			jet.rotation.z += 0.01 * speed;
		}
		if (keyState['ArrowRight']) {
			jet.rotation.z -= 0.01 * speed;
		}
		if (keyState['KeyQ']) {
			jet.rotation.y += 0.01 * speed;
		}
		if (keyState['KeyE']) {
			jet.rotation.y -= 0.01 * speed;
		}

		jet.position.z -= 0.1 * speed;

		const cameraOffset = new THREE.Vector3(0, 2, 5);
		const cameraPosition = jet.position.clone().add(cameraOffset);
		camera.position.copy(cameraPosition);
		camera.lookAt(jet.position);

		const exhaustPosition = jet.position.clone().add(new THREE.Vector3(0, 0, 2.5));
		particleVertices.push(exhaustPosition.x, exhaustPosition.y, exhaustPosition.z);
		particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(particleVertices, 3));

		for (let i = 0; i < particleVertices.length; i += 3) {
			particleVertices[i+2] += 0.1;
		}

		if (particleVertices.length > 300) {
			particleVertices.splice(0, 3);
		}

		renderer.render(scene, camera);

		requestAnimationFrame(render);
	}

	const speedElement = document.getElementById('speed');
	const altitudeElement = document.getElementById('altitude');

	function updateHUD() {
		const speed = keyState['Space'] ? 2 : 1;
		speedElement.textContent = speed;
		altitudeElement.textContent = jet.position.y.toFixed(2);
	}

	function render() {
		if (resizeRendererToDisplaySize(renderer)) {
			const canvas = renderer.domElement;
			camera.aspect = canvas.clientWidth / canvas.clientHeight;
			camera.updateProjectionMatrix();
		}

		const speed = keyState['Space'] ? 2 : 1;
		if (keyState['ArrowUp']) {
			jet.rotation.x -= 0.01 * speed;
		}
		if (keyState['ArrowDown']) {
			jet.rotation.x += 0.01 * speed;
		}
		if (keyState['ArrowLeft']) {
			jet.rotation.z += 0.01 * speed;
		}
		if (keyState['ArrowRight']) {
			jet.rotation.z -= 0.01 * speed;
		}
		if (keyState['KeyQ']) {
			jet.rotation.y += 0.01 * speed;
		}
		if (keyState['KeyE']) {
			jet.rotation.y -= 0.01 * speed;
		}

		jet.position.z -= 0.1 * speed;

		const cameraOffset = new THREE.Vector3(0, 2, 5);
		const cameraPosition = jet.position.clone().add(cameraOffset);
		camera.position.copy(cameraPosition);
		camera.lookAt(jet.position);

		const exhaustPosition = jet.position.clone().add(new THREE.Vector3(0, 0, 2.5));
		particleVertices.push(exhaustPosition.x, exhaustPosition.y, exhaustPosition.z);
		particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(particleVertices, 3));

		for (let i = 0; i < particleVertices.length; i += 3) {
			particleVertices[i+2] += 0.1;
		}

		if (particleVertices.length > 300) {
			particleVertices.splice(0, 3);
		}

		updateHUD();

		renderer.render(scene, camera);

		requestAnimationFrame(render);
	}

	requestAnimationFrame(render);
}

main();