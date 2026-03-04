import { Link } from "expo-router";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const itensPerdidos = [
  {
    id: 1,
    title: "Bing Bong · ADM",
    image:
      "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpeakplush.com%2Fwp-content%2Fuploads%2F2025%2F08%2FPeak-Bing-Bong-Plush.png&f=1&nofb=1&ipt=1726ae5fa01d4d789105c010daa73d4e05a8aab8237e14e365525d81874d2787",
  },
  {
    id: 2,
    title: "Garra · Encontrado",
    image:
      "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpeakwiki.page%2Fimages%2Fequipment%2Frescue_claw.webp&f=1&nofb=1&ipt=e8cbf256b32dda9c4256eeca3475f2c82c2a70f6ce02a1e8ebcec887db3daee1",
  },
  {
    id: 3,
    title: "Cogumelo Vermelho · Meca",
    image:
      "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpeakwiki.page%2Fimages%2Fequipment%2Fshroomberries.webp&f=1&nofb=1&ipt=bb907bc631901f6f2e97bfbb5b0dbbfc9796c2c53e33f485cb82ae9345396532",
  },
];

export default function Index() {
  return (
    <SafeAreaView style={style.container}>
      <View>
        <Text style={style.titulo}>Achados</Text>
        <Text style={style.titulo}>&</Text>
        <Text style={style.titulo}>Perdidos</Text>
        <Text style={style.welcomeText}>
          SENAI - Ricardo Lerner · 3 itens ativos
        </Text>
      </View>
      <View style={style.section}>
        <Text style={style.sectionTitle}>Todos</Text>

        <FlatList
          contentContainerStyle={style.itemList}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={itensPerdidos}
          renderItem={({ item }) => (
            <View style={style.lostItem}>
              <Image style={style.itemImage} source={{ uri: item.image }} />
              <Text style={style.itemTitle}>{item.title}</Text>
              <Link href={"/itemPage/itemPage"}>
                <Text style={style.subTitulo}> Ir para a página do item</Text>
              </Link>
            </View>
          )}
        ></FlatList>
      </View>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Image
          source={{
            uri: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fmedia1.tenor.com%2Fm%2FJ4fn92fI1VcAAAAC%2Fpeak-peak-dance.gif&f=1&nofb=1&ipt=52122a8dd1f3d87692a4ab9d451f4642028be3d2ee727df17a7570603f1b0b4a",
          }}
          style={{ width: 300, height: 200, borderRadius: 20 }}
        ></Image>
        <Text style={{ fontStyle: "italic" }}>
          Bem vindo ao Achados & Perdidos
        </Text>
        <Link href={"/itemPage/itemPage"}>
          <Text>Esperamos que encontre seu item!!</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  container: {
    backgroundColor: "#f7f4ef",
    flex: 1,
  },
  titulo: {
    color: "#d94f3d",
    fontSize: 32,
    opacity: 0.8,
    marginBottom: 1,
    fontStyle: "italic",
    fontWeight: "bold",
  },
  subTitulo: {
    fontSize: 11,
  },
  welcomeText: {
    color: "##9a9488",
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 25,
  },
  backgroundItem: {
    backgroundColor: "#000",
  },
  itemTitle: {
    color: "#000",
    marginTop: 5,
    fontSize: 12,
    fontWeight: 600,
    flexWrap: "wrap",
    fontStyle: "italic",
  },
  itemImage: {
    backgroundColor: "#FFDBCE",
    width: 120,
    height: 180,
    borderRadius: 8,
  },
  lostItem: {
    width: 120,
  },
  sectionTitle: {
    color: "#000",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
  },
  itemList: {
    gap: 15,
  },
  section: {
    marginBottom: 30,
  },
});
