import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function ItemPage() {
  return (
    <View>
      <Text>Página do item</Text>
      <Link href={"/"}>
        <Text>Voltar para a página anterior</Text>
      </Link>
    </View>
  );
}
