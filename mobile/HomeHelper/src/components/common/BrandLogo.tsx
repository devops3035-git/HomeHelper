import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {Text} from 'react-native-paper';


import logo from '../../assets/images/logo.png';
import useAppTheme from '../../hooks/useAppTheme';


export default function BrandLogo({size = 96, showTagline = true}) {
  const theme = useAppTheme();


  return (
    <View style={styles.wrapper}>
      <Image
        source={logo}
        style={{width: size, height: size}}
        resizeMode="contain"
      />
      {showTagline && (
        <Text
          variant="labelSmall"
          style={[styles.tagline, {color: theme.colors.secondary}]}>
          MANAGE TODAY. SIMPLIFY TOMORROW.
        </Text>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  wrapper: {alignItems: 'center'},
  tagline: {marginTop: 4, letterSpacing: 1},
});
