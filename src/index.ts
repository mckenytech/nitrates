import { getHostComponent, type HybridRef } from 'react-native-nitro-modules'
import MyNitroTestConfig from '../nitrogen/generated/shared/json/MyNitroTestConfig.json'
import type {
  MyNitroTestProps,
  MyNitroTestMethods,
} from './specs/my-nitro-test.nitro'


export const MyNitroTest = getHostComponent<MyNitroTestProps, MyNitroTestMethods>(
  'MyNitroTest',
  () => MyNitroTestConfig
)

export type MyNitroTestRef = HybridRef<MyNitroTestProps, MyNitroTestMethods>
