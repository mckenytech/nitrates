import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MyNitroTest } from 'react-native-my-nitro-test';

function App(): React.JSX.Element {
  return (
    <View style={styles.container}>
        <MyNitroTest isRed={true} style={styles.view} testID="my-nitro-test" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  view: {
    width: 200,
    height: 200
  }});

export default App;