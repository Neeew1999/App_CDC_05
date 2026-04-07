import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { estilos } from "./estilos";

function Cabecalho() {
    return (
        <View style={estilos.cabecalho}>
            <TouchableOpacity>
                <Text style={estilos.cabIcone}>☰</Text>
            </TouchableOpacity>
            <Text style={estilos.cabTitulo}>
                ⚽ <Text style={estilos.cabTituloDestaque}>CHAMPIONS</Text>
            </Text>
            <TouchableOpacity>
                <Text style={estilos.cabIcone}>🔍</Text>
            </TouchableOpacity>
        </View>
    );
}

export default Cabecalho;
