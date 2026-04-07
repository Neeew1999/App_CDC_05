import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import { estilos } from "./estilos";

function Banner(props) {
    return (
        <View style={estilos.banner}>
            <Image source={props.imagem} style={estilos.bannerImagem} />
            <View style={estilos.bannerTextoContainer}>
                <Text style={estilos.bannerTitulo}>{props.manchete}</Text>
                <Text style={estilos.bannerData}>{props.data}</Text>
            </View>
        </View>
    );
}

function Card(props) {
    let estilo = estilos.cardGoogle;
    if (props.tipo === 'whatsapp') estilo = estilos.cardWhatsApp;
    if (props.tipo === 'membro') estilo = estilos.cardMembro;

    return (
        <TouchableOpacity style={[estilos.card, estilo]}>
            <Image source={props.icone} style={estilos.cardIcone} />
            <Text style={estilos.cardTexto}>
                {props.texto}{' '}
                <Text style={estilos.cardDestaque}>{props.destaque}</Text>
            </Text>
        </TouchableOpacity>
    );
}

function Conteudo(props) {
    let listaCards = null;
    for (let i = 0; i < props.cards.length; i++) {
        listaCards = (
            <>
                {listaCards}
                <Card
                    tipo={props.cards[i].tipo}
                    icone={props.cards[i].icone}
                    texto={props.cards[i].texto}
                    destaque={props.cards[i].destaque}
                />
            </>
        );
    }

    let listaTags = null;
    for (let i = 0; i < props.tags.length; i++) {
        listaTags = (
            <>
                {listaTags}
                <TouchableOpacity style={estilos.tag}>
                    <Text style={estilos.tagTexto}>{props.tags[i]}</Text>
                </TouchableOpacity>
            </>
        );
    }

    return (
        <ScrollView style={estilos.conteudo}>
            <Banner imagem={props.banner.imagem} manchete={props.banner.manchete} data={props.banner.data} />
            {listaCards}
            <View style={estilos.tagsContainer}>
                {listaTags}
            </View>
        </ScrollView>
    );
}

export default Conteudo;
