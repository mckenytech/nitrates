import type {
  HybridView,
  HybridViewProps,
  HybridViewMethods,
} from 'react-native-nitro-modules'

export interface MyNitroTestProps extends HybridViewProps {
   isRed: boolean
}

export interface MyNitroTestMethods extends HybridViewMethods {}

export type MyNitroTest = HybridView<MyNitroTestProps, MyNitroTestMethods, { ios: 'swift', android: 'kotlin' }>