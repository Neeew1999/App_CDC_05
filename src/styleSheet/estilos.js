import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: '#f0f4ff',
        marginTop: 25,
    },

    // Cabeçalho
    cabecalho: {
        backgroundColor: '#070d2e',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    cabIcone: {
        color: 'white',
        fontSize: 22,
    },
    cabTitulo: {
        color: 'white',
        fontSize: 18,
        letterSpacing: 1,
    },
    cabTituloDestaque: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 2,
    },
    conteudo: {
        flex: 1,
        backgroundColor: '#f0f4ff',
    },

    // Banner principal
    banner: {
        width: '100%',
        height: 220,
        backgroundColor: '#070d2e',
        overflow: 'hidden',
    },
    bannerImagem: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    bannerTextoContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(7, 13, 80, 0.85)',
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    bannerTitulo: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
        lineHeight: 20,
    },
    bannerData: {
        color: '#aac4ff',
        fontSize: 11,
        marginTop: 4,
    },

    // Cards de inscrição
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 10,
        marginTop: 10,
        padding: 14,
        borderRadius: 8,
    },
    cardWhatsApp: {
        backgroundColor: '#e8eaf6',
    },
    cardMembro: {
        backgroundColor: '#e3f2fd',
    },
    cardGoogle: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    cardIcone: {
        width: 36,
        height: 36,
        marginRight: 12,
        resizeMode: 'contain',
    },
    cardTexto: {
        flex: 1,
        color: '#333333',
        fontSize: 14,
        lineHeight: 21,
    },
    cardDestaque: {
        fontWeight: 'bold',
        color: '#1a3fc4',
    },

    // Tags de categorias
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 10,
        paddingVertical: 14,
        marginTop: 4,
    },
    tag: {
        backgroundColor: '#1a3fc4',
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 4,
        marginRight: 8,
        marginBottom: 8,
    },
    tagTexto: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#ffffff',
    },
});

export { estilos };
