import { OrbitControls, Environment, Float, Text, Html, Sky, ContactShadows } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { TOPICS } from '../content/topics.js'
import { useAppStore } from '../store.js'

function CameraRig() {
  const view = useAppStore((s) => s.view)
  const selectedTopicId = useAppStore((s) => s.selectedTopicId)
  const reduced = useAppStore((s) => s.reducedMotion)
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3(0, 0, 0))
  const desiredPos = useRef(new THREE.Vector3(0, 7, 12))

  useEffect(() => {
    if (view === 'island') {
      target.current.set(0, 0.8, 0)
      desiredPos.current.set(0, 7.5, 12)
    } else {
      const t = TOPICS.find((x) => x.id === selectedTopicId) ?? TOPICS[0]
      target.current.set(t.position[0] * 0.25, 1.2, t.position[2] * 0.25)
      desiredPos.current.set(t.position[0] * 0.25 + 0.2, 3.2, t.position[2] * 0.25 + 6.2)
    }
  }, [view, selectedTopicId])

  useFrame((_, dt) => {
    const k = reduced ? 1 : 1 - Math.exp(-dt * 2.2)
    camera.position.lerp(desiredPos.current, k)
    const look = new THREE.Vector3().copy(target.current)
    const currentLook = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).add(camera.position)
    currentLook.lerp(look, k)
    camera.lookAt(currentLook)
  })
  return null
}

function Island() {
  return (
    <group>
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <cylinderGeometry args={[6.8, 7.8, 1.2, 64]} />
        <meshStandardMaterial color="#5b8c5a" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[0, -1.35, 0]}>
        <cylinderGeometry args={[7.8, 8.6, 1.2, 64]} />
        <meshStandardMaterial color="#7a5c3e" roughness={1} />
      </mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
        <circleGeometry args={[6.3, 64]} />
        <meshStandardMaterial color="#78b26d" roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.95, 0]}>
        <circleGeometry args={[30, 64]} />
        <meshStandardMaterial color="#1a5678" roughness={0.7} metalness={0.05} />
      </mesh>
    </group>
  )
}

function Classroom() {
  return (
    <group position={[0, 0, 0]}>
      <mesh receiveShadow position={[0, 0.1, 0]}>
        <boxGeometry args={[10.5, 0.2, 8]} />
        <meshStandardMaterial color="#d8c3a5" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.2, -3.9]}>
        <boxGeometry args={[10.5, 4.2, 0.2]} />
        <meshStandardMaterial color="#f4efe6" />
      </mesh>
      <mesh position={[-5.15, 2.2, 0]}>
        <boxGeometry args={[0.2, 4.2, 8]} />
        <meshStandardMaterial color="#eef4f7" />
      </mesh>
      <mesh position={[5.15, 2.2, 0]}>
        <boxGeometry args={[0.2, 4.2, 8]} />
        <meshStandardMaterial color="#eef4f7" />
      </mesh>
      {/* Whiteboard */}
      <mesh position={[0, 2.2, -3.78]}>
        <boxGeometry args={[4.2, 1.8, 0.08]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 2.2, -3.73]}>
        <boxGeometry args={[4.05, 1.65, 0.02]} />
        <meshStandardMaterial color="#1e6b5a" />
      </mesh>
      {/* Tables */}
      {[-2.2, 0, 2.2].map((x) => (
        <group key={x} position={[x, 0, 0.6]}>
          <mesh castShadow receiveShadow position={[0, 0.75, 0]}>
            <boxGeometry args={[1.5, 0.08, 0.9]} />
            <meshStandardMaterial color="#caa472" />
          </mesh>
          {[[-0.6,-0.35], [0.6,-0.35], [-0.6,0.35], [0.6,0.35]].map(([lx,lz],i) => (
            <mesh key={i} position={[lx,0.38,lz]}>
              <cylinderGeometry args={[0.04,0.04,0.74,12]} />
              <meshStandardMaterial color="#8b6842" />
            </mesh>
          ))}
        </group>
      ))}
      {/* Calm corner */}
      <mesh position={[3.9, 0.45, 2.4]} castShadow>
        <boxGeometry args={[1.4, 0.9, 1.4]} />
        <meshStandardMaterial color="#9fd3c7" />
      </mesh>
      <Text position={[3.9, 1.05, 2.4]} fontSize={0.18} color="#13443b" anchorX="center" anchorY="middle">Sudut Tenang</Text>
    </group>
  )
}

function TopicNode({ topic, active }) {
  const selectTopic = useAppStore((s) => s.selectTopic)
  const view = useAppStore((s) => s.view)
  const [hovered, setHovered] = useState(false)
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.position.y = topic.position[1] + Math.sin(t + topic.id) * 0.08
    ref.current.rotation.y += 0.003
  })
  return (
    <group>
      <Float speed={1.2} floatIntensity={0.2} rotationIntensity={0.1}>
        <mesh
          ref={ref}
          position={topic.position}
          castShadow
          onClick={(e) => { e.stopPropagation(); selectTopic(topic.id) }}
          onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
          onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
        >
          <icosahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color={topic.color} emissive={topic.color} emissiveIntensity={active || hovered ? 0.9 : 0.35} roughness={0.25} metalness={0.1} />
        </mesh>
      </Float>
      {(hovered || active || view === 'island') && (
        <Html position={[topic.position[0], topic.position[1] + 0.8, topic.position[2]]} center distanceFactor={10}>
          <div style={{ padding: '4px 8px', borderRadius: 999, background: 'rgba(7,19,28,0.75)', border: '1px solid rgba(173,216,230,0.2)', color: '#edf7f8', fontSize: 11, whiteSpace: 'nowrap', backdropFilter: 'blur(8px)' }}>
            {topic.id}. {topic.title.length > 34 ? topic.title.slice(0, 34) + '…' : topic.title}
          </div>
        </Html>
      )}
    </group>
  )
}

function Hotspots({ topic }) {
  const [open, setOpen] = useState(null)
  if (!topic) return null
  return (
    <group position={[topic.position[0] * 0.25, 0, topic.position[2] * 0.25]}>
      {topic.hotspots.map((h) => (
        <group key={h.id} position={h.pos}>
          <mesh onClick={(e) => { e.stopPropagation(); setOpen(open === h.id ? null : h.id) }}
            onPointerOver={() => { document.body.style.cursor = 'pointer' }}
            onPointerOut={() => { document.body.style.cursor = 'default' }}>
            <sphereGeometry args={[0.12, 20, 20]} />
            <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.8} />
          </mesh>
          <Html center distanceFactor={8}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <button onClick={() => setOpen(open === h.id ? null : h.id)}
                style={{ background: 'rgba(7,19,28,.85)', color: '#edf7f8', border: '1px solid rgba(255,209,102,.5)', borderRadius: 999, padding: '3px 8px', fontSize: 11, cursor: 'pointer' }}>
                {h.label}
              </button>
              {open === h.id && (
                <div style={{ width: 220, background: 'rgba(7,19,28,.92)', color: '#d7ecef', border: '1px solid rgba(173,216,230,.2)', borderRadius: 12, padding: 10, fontSize: 12, lineHeight: 1.45 }}>
                  {h.text}
                </div>
              )}
            </div>
          </Html>
        </group>
      ))}
    </group>
  )
}

export default function Scene() {
  const view = useAppStore((s) => s.view)
  const selectedTopicId = useAppStore((s) => s.selectedTopicId)
  const selected = useMemo(() => TOPICS.find((t) => t.id === selectedTopicId), [selectedTopicId])

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight castShadow position={[8, 12, 6]} intensity={1.8} shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <pointLight position={[-6, 4, -4]} intensity={12} color="#7ce7c4" />
      <Sky sunPosition={[100, 20, 100]} turbidity={8} rayleigh={2} />
      <Environment preset="sunset" />

      <Island />
      {view === 'classroom' && <Classroom />}
      {TOPICS.map((t) => <TopicNode key={t.id} topic={t} active={selectedTopicId === t.id} />)}
      {view === 'classroom' && <Hotspots topic={selected} />}

      <ContactShadows position={[0, 0.12, 0]} opacity={0.35} scale={20} blur={2} far={10} />
      <CameraRig />
      <OrbitControls enablePan={false} minDistance={4} maxDistance={18} maxPolarAngle={Math.PI / 2.05} />
    </>
  )
}
