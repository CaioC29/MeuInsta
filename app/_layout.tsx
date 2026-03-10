import { ScrollView, StyleSheet, useColorScheme } from 'react-native';
import { Feed } from './feed';
import { Text } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';



export default function RootLayout() {
  const colorScheme = useColorScheme();


  return (
    <SafeAreaView>
      <ScrollView>

        <Feed nomePerfil="João Silva"
          fotoPerfil="https://thispersondoesnotexist.com/"
          imagem="https://wallpapers.com/images/hd/black-and-white-ocean-1080-x-1350-wallpaper-g8pa0t4oi1ls9zav.jpg"
          legenda="Sou uma legenda merda" />

          <Feed nomePerfil="Pedro Álvaro"
          fotoPerfil="https://thispersondoesnotexist.com/"
          imagem="https://wallpapers.com/images/hd/vertical-monitor-c03prmwnzoklgcbv.jpg"
          legenda="Sou uma legenda merda" />


      </ScrollView>
    </SafeAreaView>

    
  );
}


const styles = StyleSheet.create({
  container: {
    
  },

  nomePerfil: {
    padding: 20,
    margin: 10
  },

  imagem: {
    width: 1080,
    height: 500
  },

  botoesPost: {
    flexDirection: 'row',

  },

  botao: {
    padding: 10
  },

  legenda: {
    marginTop: 10,
    padding: 10
  }
}); 