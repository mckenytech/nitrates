import type { HybridObject } from 'react-native-nitro-modules'

// Repro: obj.pos.x crashes at ~5K objects, obj.x works at 10K+

export interface Vec2Handle extends HybridObject<{ ios: 'swift', android: 'c++' }> {
  x: number
  y: number
}

export interface TestObject extends HybridObject<{ ios: 'swift', android: 'c++' }> {
  readonly pos: Vec2Handle  // crashes
  x: number  // works
  y: number
  onUpdate(callback: (delta: number) => void): void
}

export interface TestRunner extends HybridObject<{ ios: 'swift', android: 'c++' }> {
  createObject(): TestObject
  startLoop(): void
  stopLoop(): void
  readonly objectCount: number
}
