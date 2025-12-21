import React, { useEffect, useState, useRef } from 'react'
import { View, Text, Button, StyleSheet } from 'react-native'
import { NitroModules } from 'react-native-nitro-modules'
import type { TestRunner } from 'react-native-my-nitro-test'

const OBJECT_COUNT = 5000

function App(): React.JSX.Element {
  const [status, setStatus] = useState('Ready')
  const [useVec2Handle, setUseVec2Handle] = useState(true)
  const [isRunning, setIsRunning] = useState(false)
  const runnerRef = useRef<TestRunner | null>(null)

  const startTest = () => {
    try {
      const runner = NitroModules.createHybridObject<TestRunner>('TestRunner')
      runnerRef.current = runner

      setStatus(`Creating ${OBJECT_COUNT} objects...`)
      console.log(`Creating ${OBJECT_COUNT} objects...`)

      for (let i = 0; i < OBJECT_COUNT; i++) {
        const obj = runner.createObject()

        if (useVec2Handle) {
          // crashes at ~5K
          obj.onUpdate((delta: number) => {
            obj.pos.x = obj.pos.x + 100 * delta
            obj.pos.y = obj.pos.y + 100 * delta
            obj.pos.x += 100 * delta
            obj.pos.y += 100 * delta
          })
        } else {
          // works at 10K+
          obj.onUpdate((delta: number) => {
            obj.x = obj.x + 100 * delta
          })
        }
      }

      setStatus(`Starting C++ game loop...`)
      console.log(`Starting C++ game loop with ${useVec2Handle ? 'Vec2Handle' : 'primitive'} pattern`)
      setIsRunning(true)
      runner.startLoop()

    } catch (error: any) {
      setStatus(`Error: ${error.message}`)
      console.error('Test error:', error)
    }
  }

  const stopTest = () => {
    if (runnerRef.current) {
      runnerRef.current.stopLoop()
      runnerRef.current = null
    }
    setIsRunning(false)
    setStatus('Stopped - check logcat for FPS/jsExec')
  }

  useEffect(() => () => {
    if (runnerRef.current) {
      runnerRef.current.stopLoop()
    }
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nitro HybridObject Crash Test</Text>
      <Text style={styles.label}>Objects: {OBJECT_COUNT}</Text>
      <Text style={styles.label}>
        Pattern: {useVec2Handle ? 'obj.pos.x (Vec2Handle)' : 'obj.x (primitive)'}
      </Text>

      <View style={styles.buttons}>
        <Button
          title={useVec2Handle ? '> Vec2Handle' : 'Vec2Handle'}
          onPress={() => setUseVec2Handle(true)}
          disabled={isRunning}
        />
        <Button
          title={!useVec2Handle ? '> Primitive' : 'Primitive'}
          onPress={() => setUseVec2Handle(false)}
          disabled={isRunning}
        />
      </View>

      <View style={styles.buttons}>
        {!isRunning ? (
          <Button title="Start Test" onPress={startTest} />
        ) : (
          <Button title="Stop Test" onPress={stopTest} color="red" />
        )}
      </View>

      <Text style={styles.status}>{status}</Text>
      <Text style={styles.info}>
        Check logcat for: "NitroCrashTest"
      </Text>
      <Text style={styles.info}>
        {useVec2Handle
          ? 'Vec2Handle: nested HybridObject (crashes at ~5K)'
          : 'Primitive: direct number (works at 10K+)'}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#1a1a1a' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  label: { fontSize: 16, color: '#ccc', marginVertical: 5 },
  buttons: { flexDirection: 'row', gap: 10, marginVertical: 10 },
  status: { fontSize: 14, color: '#0f0', marginTop: 20 },
  info: { fontSize: 12, color: '#888', marginTop: 10, textAlign: 'center' },
})

export default App
