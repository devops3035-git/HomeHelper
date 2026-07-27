import React from 'react';
import {StyleSheet} from 'react-native';
import {Text} from 'react-native-paper';


import SurfaceCard from '../../components/cards/SurfaceCard';
import BrandLogo from '../../components/common/BrandLogo';
import ScreenContainer from '../../components/common/ScreenContainer';
import useAppTheme from '../../hooks/useAppTheme';
import useTranslation from '../../hooks/useTranslation';


const APP_VERSION = '1.0.0';


export default function AboutScreen() {
  const theme = useAppTheme();
  const {t} = useTranslation();


  return (
    <ScreenContainer scroll contentStyle={styles.content} edges={{top: false, bottom: true}}>
      <BrandLogo size={160} />


      <SurfaceCard style={styles.card}>
        <Text
          variant="bodyLarge"
          style={[styles.body, {color: theme.colors.onSurfaceVariant}]}>
          {t('settings.aboutBody')}
        </Text>
      </SurfaceCard>


      <Text variant="labelSmall" style={[styles.version, {color: theme.colors.onSurfaceVariant}]}>
        {t('settings.version').toUpperCase()} {APP_VERSION}
      </Text>
    </ScreenContainer>
  );
}


const styles = StyleSheet.create({
  content: {flexGrow: 1, alignItems: 'center', justifyContent: 'center'},
  card: {marginTop: 32, width: '100%'},
  body: {textAlign: 'center'},
  version: {marginTop: 24},
});
