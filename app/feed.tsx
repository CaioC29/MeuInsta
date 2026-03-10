import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export function Feed({ nomePerfil, fotoPerfil, imagem, legenda }) {
    return (
        <SafeAreaView> 
              <View style={styles.nomePerfil}>
                <Image source={{ uri: fotoPerfil }} style={styles.imagemPerfil} />
                <Text style={styles.nomePerfilText}>{nomePerfil}</Text>
                <Ionicons name="ellipsis-horizontal" size={32} color="black" style={styles.nomePerfilText} />
              </View>
              <View>
            <Image source={{ uri: imagem }} style={styles.imagem} />
          </View>
          <View style={styles.botoesPost}>
            <Ionicons name="heart-outline" size={32} color="black" style={styles.botao} />
            <Ionicons name="chatbubble-outline" size={32} color="black" style={styles.botao} />
            <Ionicons name="send-outline" size={32} color="black" style={styles.botao} />
          </View>
          <View style={styles.legenda}>
            <Text>{nomePerfil}      {legenda}</Text>
          </View>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
  nomePerfil: {
    flexDirection: 'row',
    padding: 5,
    margin: 8
  },

  nomePerfilText: {
    marginLeft: 10,
    paddingTop: 10,
  },

  imagemPerfil: {
    width: 35,
    height: 35,
    borderRadius: 50
  },

  imagem: {
    width: `100%`,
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